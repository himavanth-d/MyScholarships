export type Language = 'en' | 'kn';
export type ThemeMode = 'light' | 'dark';

export type ProviderType = 'karnataka-govt' | 'central-govt' | 'state-govt' | 'sample-trust';

export type RecordAuthenticity = 'official' | 'sample';

export type EducationLevel =
  | 'School (Class 1–10)'
  | 'PUC / Class 11–12'
  | 'ITI / Polytechnic Diploma'
  | 'Undergraduate (UG)'
  | 'Postgraduate (PG)'
  | 'PhD / Research';

export type CourseStream =
  | 'All Streams / General'
  | 'Arts, Humanities & Commerce'
  | 'Basic & Natural Sciences'
  | 'Engineering & Technology'
  | 'Medical & Allied Health'
  | 'Agriculture & Veterinary'
  | 'Management, Law & Design'
  | 'Vocational / ITI / Diploma';

export type SocialCategory =
  | 'General'
  | 'OBC (Cat-1 / 2A / 3A / 3B)'
  | 'SC'
  | 'ST'
  | 'Minority'
  | 'PwD (Differently-Abled)';

export interface ScholarshipEligibility {
  states: string[]; // ['All India'] or specific state names e.g. ['Karnataka']
  educationLevels: EducationLevel[];
  courses: CourseStream[];
  categories: SocialCategory[]; // Empty or includes all if open to all
  minMarksPercent: number; // 0 means pass / no specific percentage cutoff
  maxAnnualIncomeINR: number | null; // null means no strict income ceiling
  genderRestriction?: 'Female' | 'Any';
  specialConditionLabel?: string;
  specialConditionKey?: 'farmer-ward' | 'labour-ward' | 'capf-ward' | 'govt-school' | 'top-1-percent';
}

export interface Scholarship {
  id: string;
  title: string;
  titleKn?: string;
  shortDepartment: string;
  providerName: string;
  providerType: ProviderType;
  recordType: RecordAuthenticity;
  featured?: boolean;
  popularScheme?: boolean;
  summary: string;
  summaryKn?: string;
  description: string;
  benefitsSummary: string;
  estimatedAnnualBenefitINR: number; // Used strictly for sorting/estimates; clearly marked as indicative
  benefitsBreakdown: string[];
  eligibility: ScholarshipEligibility;
  eligibilityBullets: string[];
  requiredDocuments: string[];
  applicationProcess: string[];
  deadlineNote: string;
  isCycleActiveNote: string;
  lastVerified: string;
  officialUrl: string;
  portalName: string;
}

export interface StudentProfile {
  studentName: string;
  state: string;
  district: string;
  educationLevel: EducationLevel;
  course: CourseStream;
  academicYear: string;
  marksPercent: number;
  annualIncomeINR: number;
  category: SocialCategory;
  gender: 'Any' | 'Female' | 'Male';
  isFarmerWard: boolean;
  isLabourWard: boolean;
  isGovtSchoolStudent: boolean;
}

export interface RuleCheckResult {
  criterion: string;
  passed: boolean;
  isConditional?: boolean;
  detail: string;
}

export type MatchStatus = 'eligible' | 'conditional' | 'not-eligible';

export interface EligibilityMatch {
  scholarship: Scholarship;
  status: MatchStatus;
  score: number;
  checks: RuleCheckResult[];
  summaryReason: string;
}

export type ApplicationStatus =
  | 'Researching'
  | 'Gathering Documents'
  | 'Submitted on Portal'
  | 'Under Verification'
  | 'Completed / Disbursed';

export interface TrackedApplication {
  scholarshipId: string;
  status: ApplicationStatus;
  portalRefId: string;
  notes: string;
  updatedAt: string;
}

export interface DeadlineReminder {
  id: string;
  scholarshipId?: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
  priority: 'High' | 'Medium' | 'Normal';
  note: string;
}

export interface FeedbackSubmission {
  id: string;
  name: string;
  email: string;
  location: string;
  topic: string;
  message: string;
  submittedAt: string;
}
