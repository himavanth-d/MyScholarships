import {
  EligibilityMatch,
  RuleCheckResult,
  Scholarship,
  StudentProfile,
} from '../types/scholarship';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function evaluateScholarshipEligibility(
  scholarship: Scholarship,
  profile: StudentProfile
): EligibilityMatch {
  const { eligibility } = scholarship;
  const checks: RuleCheckResult[] = [];
  let hardFailCount = 0;
  let conditionalCount = 0;

  // 1. State / Domicile Check
  const stateAllowed =
    eligibility.states.includes('All India') ||
    eligibility.states.includes(profile.state);
  if (!stateAllowed) hardFailCount += 1;
  checks.push({
    criterion: 'State / Domicile',
    passed: stateAllowed,
    detail: stateAllowed
      ? eligibility.states.includes('All India')
        ? `Open across All India (matches ${profile.state}).`
        : `Matches your state (${profile.state}).`
      : `Requires domicile in ${eligibility.states.join(', ')}; your profile lists ${profile.state}.`,
  });

  // 2. Education Level Check
  const levelAllowed = eligibility.educationLevels.includes(profile.educationLevel);
  if (!levelAllowed) hardFailCount += 1;
  checks.push({
    criterion: 'Education Level',
    passed: levelAllowed,
    detail: levelAllowed
      ? `Covers ${profile.educationLevel}.`
      : `Restricted to ${eligibility.educationLevels.join(', ')}; your level is ${profile.educationLevel}.`,
  });

  // 3. Course / Stream Check
  const courseAllowed =
    eligibility.courses.includes('All Streams / General') ||
    profile.course === 'All Streams / General' ||
    eligibility.courses.includes(profile.course);
  if (!courseAllowed) hardFailCount += 1;
  checks.push({
    criterion: 'Course / Stream',
    passed: courseAllowed,
    detail: courseAllowed
      ? `Applicable to ${profile.course}.`
      : `Requires ${eligibility.courses.join(', ')}; your stream is ${profile.course}.`,
  });

  // 4. Social Category Check
  const categoryAllowed = eligibility.categories.includes(profile.category);
  if (!categoryAllowed) hardFailCount += 1;
  checks.push({
    criterion: 'Social Category',
    passed: categoryAllowed,
    detail: categoryAllowed
      ? `Open to ${profile.category}.`
      : `Open to ${eligibility.categories.join(', ')}; your selected category is ${profile.category}.`,
  });

  // 5. Minimum Academic Marks Check
  const marksAllowed = profile.marksPercent >= eligibility.minMarksPercent;
  if (!marksAllowed) hardFailCount += 1;
  checks.push({
    criterion: 'Previous Marks',
    passed: marksAllowed,
    detail:
      eligibility.minMarksPercent === 0
        ? `No minimum percentage cutoff beyond passing (${profile.marksPercent}% entered).`
        : marksAllowed
        ? `Your ${profile.marksPercent}% meets the minimum ${eligibility.minMarksPercent}% requirement.`
        : `Requires at least ${eligibility.minMarksPercent}% in previous exam; you entered ${profile.marksPercent}%.`,
  });

  // 6. Family Income Ceiling Check
  const incomeAllowed =
    eligibility.maxAnnualIncomeINR === null ||
    profile.annualIncomeINR <= eligibility.maxAnnualIncomeINR;
  if (!incomeAllowed) hardFailCount += 1;
  checks.push({
    criterion: 'Annual Family Income',
    passed: incomeAllowed,
    detail:
      eligibility.maxAnnualIncomeINR === null
        ? `No family income cap specified (${formatINR(profile.annualIncomeINR)} entered).`
        : incomeAllowed
        ? `Your income (${formatINR(profile.annualIncomeINR)}) is within the ${formatINR(
            eligibility.maxAnnualIncomeINR
          )} ceiling.`
        : `Exceeds the ${formatINR(eligibility.maxAnnualIncomeINR)} annual income limit (entered ${formatINR(
            profile.annualIncomeINR
          )}).`,
  });

  // 7. Gender Check (when restricted)
  if (eligibility.genderRestriction === 'Female') {
    if (profile.gender === 'Female') {
      checks.push({
        criterion: 'Gender Eligibility',
        passed: true,
        detail: 'Matches female-only scheme requirement.',
      });
    } else if (profile.gender === 'Any') {
      conditionalCount += 1;
      checks.push({
        criterion: 'Gender Eligibility',
        passed: false,
        isConditional: true,
        detail: 'Exclusively for girl students (select Female in profile if applicable).',
      });
    } else {
      hardFailCount += 1;
      checks.push({
        criterion: 'Gender Eligibility',
        passed: false,
        detail: 'Exclusively for female students.',
      });
    }
  }

  // 8. Special Condition Checks (Farmer Ward, Labour Ward, Govt School, CAPF, Top 1%)
  if (eligibility.specialConditionKey) {
    if (eligibility.specialConditionKey === 'farmer-ward') {
      const ok = profile.isFarmerWard;
      if (!ok) hardFailCount += 1;
      checks.push({
        criterion: 'Farmer Family (FRUITS ID)',
        passed: ok,
        detail: ok
          ? 'Matches farmer landholding household status.'
          : 'Requires parent to hold Karnataka agricultural land & FRUITS ID.',
      });
    } else if (eligibility.specialConditionKey === 'labour-ward') {
      const ok = profile.isLabourWard;
      if (!ok) hardFailCount += 1;
      checks.push({
        criterion: 'Registered Labour Ward',
        passed: ok,
        detail: ok
          ? 'Matches registered Karnataka Labour Welfare worker ward status.'
          : 'Requires parent to be registered with Karnataka Labour Welfare Board.',
      });
    } else if (eligibility.specialConditionKey === 'govt-school') {
      const ok = profile.isGovtSchoolStudent;
      if (!ok) hardFailCount += 1;
      checks.push({
        criterion: 'Government / Aided School',
        passed: ok,
        detail: ok
          ? 'Matches Govt / Govt-aided school enrollment & state NMMSS exam requirement.'
          : 'Requires enrollment in a Government or Government-aided school.',
      });
    } else if (eligibility.specialConditionKey === 'capf-ward') {
      conditionalCount += 1;
      checks.push({
        criterion: 'CAPF / Assam Rifles Ward',
        passed: false,
        isConditional: true,
        detail: 'Requires parent/spouse service in CAPF, Assam Rifles, or eligible State Police.',
      });
    } else if (eligibility.specialConditionKey === 'top-1-percent') {
      conditionalCount += 1;
      checks.push({
        criterion: 'Top 1% Board / Rank Proof',
        passed: false,
        isConditional: true,
        detail: 'Subject to Class 12 Board Top 1% advisory note or qualifying JEE/NEET rank.',
      });
    }
  }

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  let status: EligibilityMatch['status'] = 'eligible';
  let summaryReason = `Matches all ${checks.length} evaluated criteria for your profile.`;

  if (hardFailCount > 0) {
    status = 'not-eligible';
    const failedNames = checks
      .filter((c) => !c.passed && !c.isConditional)
      .map((c) => c.criterion);
    summaryReason = `Does not match on: ${failedNames.join(', ')}.`;
  } else if (conditionalCount > 0 || scholarship.recordType === 'sample') {
    status = 'conditional';
    summaryReason =
      scholarship.recordType === 'sample'
        ? 'Matches illustrative sample criteria (demo record — verify official schemes for actual applications).'
        : 'Meets core academic & income rules; subject to verifying the special condition below.';
  }

  return {
    scholarship,
    status,
    score,
    checks,
    summaryReason,
  };
}

export function evaluateAllScholarships(
  scholarships: Scholarship[],
  profile: StudentProfile
): EligibilityMatch[] {
  const rankOrder = { eligible: 0, conditional: 1, 'not-eligible': 2 };
  return scholarships
    .map((s) => evaluateScholarshipEligibility(s, profile))
    .sort((a, b) => {
      if (rankOrder[a.status] !== rankOrder[b.status]) {
        return rankOrder[a.status] - rankOrder[b.status];
      }
      // Prefer official records before sample records within the same match tier
      if (a.scholarship.recordType !== b.scholarship.recordType) {
        return a.scholarship.recordType === 'official' ? -1 : 1;
      }
      return b.score - a.score;
    });
}
