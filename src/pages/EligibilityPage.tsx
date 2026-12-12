import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { RoutePath } from '../components/Navbar';
import { ScholarshipCard } from '../components/ScholarshipCard';
import {
  ACADEMIC_YEARS,
  COURSE_STREAMS,
  EDUCATION_LEVELS,
  INDIAN_STATES,
  KARNATAKA_DISTRICTS,
  SOCIAL_CATEGORIES,
} from '../data/locations';
import { SCHOLARSHIPS } from '../data/scholarships';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';
import {
  CourseStream,
  EducationLevel,
  MatchStatus,
  SocialCategory,
} from '../types/scholarship';
import { evaluateAllScholarships, formatINR } from '../utils/eligibilityEngine';

interface EligibilityPageProps {
  navigate: (to: RoutePath) => void;
}

export function EligibilityPage({ navigate }: EligibilityPageProps) {
  const {
    language,
    profile,
    setProfile,
    hasCheckedEligibility,
    setHasCheckedEligibility,
    resetEligibilityProfile,
  } = useApp();
  const copy = getCopy(language);

  const [step, setStep] = useState<number>(hasCheckedEligibility ? 4 : 1);
  const [resultFilter, setResultFilter] = useState<'all' | MatchStatus>('all');
  const [expandedRules, setExpandedRules] = useState<Record<string, boolean>>({});
  const [validationError, setValidationError] = useState<string | null>(null);

  const matches = useMemo(
    () => evaluateAllScholarships(SCHOLARSHIPS, profile),
    [profile]
  );

  const counts = useMemo(() => {
    return {
      all: matches.length,
      eligible: matches.filter((m) => m.status === 'eligible').length,
      conditional: matches.filter((m) => m.status === 'conditional').length,
      'not-eligible': matches.filter((m) => m.status === 'not-eligible').length,
    };
  }, [matches]);

  const filteredMatches = useMemo(() => {
    if (resultFilter === 'all') return matches;
    return matches.filter((m) => m.status === resultFilter);
  }, [matches, resultFilter]);

  const validateStep = (targetStep: number): boolean => {
    setValidationError(null);
    if (step === 1 && targetStep > 1) {
      if (!profile.state) {
        setValidationError('Please select your state of domicile.');
        return false;
      }
      if (!profile.district.trim()) {
        setValidationError('Please select or enter your district.');
        return false;
      }
    }
    if (step === 3 && targetStep > 3) {
      if (Number.isNaN(profile.marksPercent) || profile.marksPercent < 0 || profile.marksPercent > 100) {
        setValidationError('Previous examination marks must be between 0% and 100%.');
        return false;
      }
      if (Number.isNaN(profile.annualIncomeINR) || profile.annualIncomeINR < 0) {
        setValidationError('Please enter a valid non-negative annual family income.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step + 1)) return;
    if (step === 3) {
      setHasCheckedEligibility(true);
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleRunDirectMatch = () => {
    if (!validateStep(4)) return;
    setHasCheckedEligibility(true);
    setStep(4);
  };

  const handleReset = () => {
    resetEligibilityProfile();
    setValidationError(null);
    setStep(1);
    setResultFilter('all');
  };

  const toggleRuleBreakdown = (id: string) => {
    setExpandedRules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stepsMeta = [
    { num: 1, label: copy.eligibility.step1 },
    { num: 2, label: copy.eligibility.step2 },
    { num: 3, label: copy.eligibility.step3 },
    { num: 4, label: copy.eligibility.step4 },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
            Zero Registration · Rule-by-Rule Transparency
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {copy.eligibility.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {copy.eligibility.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.eligibility.reset}</span>
        </button>
      </div>

      {/* Stepper Bar */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stepsMeta.map((item) => {
          const active = step === item.num;
          const completed = step > item.num || (item.num === 4 && hasCheckedEligibility);
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num <= step || hasCheckedEligibility) {
                  setValidationError(null);
                  setStep(item.num);
                }
              }}
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/40'
                  : completed
                  ? 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-[#0D152B]'
                  : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                  active
                    ? 'bg-blue-700 text-white'
                    : completed
                    ? 'bg-slate-900 text-white dark:bg-slate-700'
                    : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                0{item.num}
              </span>
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Validation Error Banner */}
      {validationError && (
        <div
          role="alert"
          className="mt-6 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Multi-Step Form Panel */}
      {step < 4 && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D152B]">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Step 1: Student Location &amp; Profile
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  State domicile determines eligibility for Karnataka SSP and state-level welfare schemes.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Student Name (Optional)
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={profile.studentName}
                    onChange={(e) => setProfile({ ...profile, studentName: e.target.value })}
                    placeholder="e.g., Rakshitha Kulkarni"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="student-gender"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Gender (Used for women-specific schemes like AICTE Pragati)
                  </label>
                  <select
                    id="student-gender"
                    value={profile.gender}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        gender: e.target.value as 'Any' | 'Female' | 'Male',
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="Any">Prefer not to specify / Any</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="student-state"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Domicile State *
                  </label>
                  <select
                    id="student-state"
                    value={profile.state}
                    onChange={(e) => {
                      const nextState = e.target.value;
                      setProfile({
                        ...profile,
                        state: nextState,
                        district: nextState === 'Karnataka' ? 'Bengaluru Urban' : '',
                      });
                    }}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="student-district"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    District *
                  </label>
                  {profile.state === 'Karnataka' ? (
                    <select
                      id="student-district"
                      value={profile.district}
                      onChange={(e) => setProfile({ ...profile, district: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      {KARNATAKA_DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="student-district"
                      type="text"
                      value={profile.district}
                      onChange={(e) => setProfile({ ...profile, district: e.target.value })}
                      placeholder="Enter your district name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Step 2: Education Level, Course &amp; Academic Year
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Pre-matric, Post-matric, Technical, and Basic Science schemes have distinct level rules.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <label
                    htmlFor="education-level"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Current Education Level *
                  </label>
                  <select
                    id="education-level"
                    value={profile.educationLevel}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        educationLevel: e.target.value as EducationLevel,
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {EDUCATION_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="course-stream"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Course / Stream *
                  </label>
                  <select
                    id="course-stream"
                    value={profile.course}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        course: e.target.value as CourseStream,
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {COURSE_STREAMS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="academic-year"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Academic Year *
                  </label>
                  <select
                    id="academic-year"
                    value={profile.academicYear}
                    onChange={(e) => setProfile({ ...profile, academicYear: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {ACADEMIC_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Step 3: Marks, Family Income &amp; Category
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Used locally in your browser to evaluate income limits, merit cutoffs, and special schemes.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <label
                    htmlFor="marks-percent"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Previous Exam Marks (%) *
                  </label>
                  <div className="mt-1.5 flex items-center gap-3">
                    <input
                      id="marks-percent"
                      type="number"
                      min={0}
                      max={100}
                      step={0.5}
                      value={profile.marksPercent}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          marksPercent: Math.min(100, Math.max(0, Number(e.target.value))),
                        })
                      }
                      className="w-28 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                    <input
                      type="range"
                      aria-label="Previous exam marks slider"
                      min={35}
                      max={100}
                      value={profile.marksPercent}
                      onChange={(e) =>
                        setProfile({ ...profile, marksPercent: Number(e.target.value) })
                      }
                      className="w-full accent-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="annual-income"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Annual Family Income (INR) *
                  </label>
                  <input
                    id="annual-income"
                    type="number"
                    min={0}
                    step={5000}
                    value={profile.annualIncomeINR}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        annualIncomeINR: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      { label: '₹80k', val: 80000 },
                      { label: '₹1.8L', val: 180000 },
                      { label: '₹3L', val: 300000 },
                      { label: '₹6L', val: 600000 },
                    ].map((preset) => (
                      <button
                        key={preset.val}
                        type="button"
                        onClick={() => setProfile({ ...profile, annualIncomeINR: preset.val })}
                        className={`rounded border px-2 py-0.5 font-mono text-xs transition-colors ${
                          profile.annualIncomeINR === preset.val
                            ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="social-category"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Social Category *
                  </label>
                  <select
                    id="social-category"
                    value={profile.category}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        category: e.target.value as SocialCategory,
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {SOCIAL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special Household Eligibility Flags */}
              <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Special Scheme Conditions (Select any that apply)
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 p-3 text-xs hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/60">
                    <input
                      type="checkbox"
                      checked={profile.isFarmerWard}
                      onChange={(e) =>
                        setProfile({ ...profile, isFarmerWard: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-blue-700"
                    />
                    <span className="text-slate-700 dark:text-slate-300">
                      Parent is a Karnataka Farmer (FRUITS ID holder for Raitha Vidya Nidhi)
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 p-3 text-xs hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/60">
                    <input
                      type="checkbox"
                      checked={profile.isLabourWard}
                      onChange={(e) =>
                        setProfile({ ...profile, isLabourWard: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-blue-700"
                    />
                    <span className="text-slate-700 dark:text-slate-300">
                      Parent is a registered worker under Karnataka Labour Welfare Board
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 p-3 text-xs hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/60">
                    <input
                      type="checkbox"
                      checked={profile.isGovtSchoolStudent}
                      onChange={(e) =>
                        setProfile({ ...profile, isGovtSchoolStudent: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-blue-700"
                    />
                    <span className="text-slate-700 dark:text-slate-300">
                      Enrolled in a Government or Govt-aided school (for NMMSS)
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Wizard Navigation Buttons */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6 dark:border-slate-800">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => {
                setValidationError(null);
                setStep((s) => Math.max(1, s - 1));
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-3">
              {step < 3 && (
                <button
                  type="button"
                  onClick={handleRunDirectMatch}
                  className="text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  Skip to Results
                </button>
              )}
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-blue-600 hover:to-violet-600"
              >
                <span>{step === 3 ? copy.eligibility.runCheck : 'Continue'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Match Results & Explanations */}
      {step === 4 && (
        <div className="mt-8 space-y-8">
          {/* Active Profile Summary Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                  Evaluated Profile Summary
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                  {profile.studentName ? `${profile.studentName} — ` : ''}
                  {profile.district ? `${profile.district}, ` : ''}
                  {profile.state}
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {profile.educationLevel} · {profile.course} · {profile.category} ·{' '}
                  <span className="font-mono tabular-nums">{profile.marksPercent}%</span> Marks ·{' '}
                  <span className="font-mono tabular-nums">
                    {formatINR(profile.annualIncomeINR)}
                  </span>{' '}
                  Annual Income
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Edit Profile Details
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter eligibility results"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
            >
              {[
                { id: 'all', label: `All (${counts.all})` },
                { id: 'eligible', label: `Eligible (${counts.eligible})` },
                { id: 'conditional', label: `Conditional (${counts.conditional})` },
                { id: 'not-eligible', label: `Not Eligible (${counts['not-eligible']})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={resultFilter === tab.id}
                  onClick={() => setResultFilter(tab.id as 'all' | MatchStatus)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    resultFilter === tab.id
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Note: Matching is indicative only. Always verify official circulars before applying.
            </p>
          </div>

          {/* Results List with Expandable Rule Explanations */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredMatches.map((match) => {
              const isExpanded = expandedRules[match.scholarship.id] ?? match.status !== 'not-eligible';
              return (
                <div key={match.scholarship.id} className="flex flex-col gap-3">
                  <ScholarshipCard
                    scholarship={match.scholarship}
                    match={match}
                    onSelect={(id) => navigate({ page: 'scholarship', id })}
                  />

                  {/* Rule-by-rule criterion breakdown */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/50">
                    <button
                      type="button"
                      onClick={() => toggleRuleBreakdown(match.scholarship.id)}
                      className="flex w-full items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      <span>
                        Why this result? ({match.checks.filter((c) => c.passed).length}/
                        {match.checks.length} rules satisfied)
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <ul className="mt-3 space-y-2 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
                        {match.checks.map((check) => (
                          <li key={check.criterion} className="flex items-start gap-2">
                            {check.passed ? (
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                                aria-hidden="true"
                              />
                            ) : check.isConditional ? (
                              <AlertCircle
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400"
                                aria-hidden="true"
                              />
                            )}
                            <div>
                              <span className="font-semibold text-slate-900 dark:text-slate-100">
                                {check.criterion}:{' '}
                              </span>
                              <span className="text-slate-600 dark:text-slate-300">
                                {check.detail}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
