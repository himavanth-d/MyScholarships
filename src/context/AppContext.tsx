import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ApplicationStatus,
  DeadlineReminder,
  FeedbackSubmission,
  Language,
  StudentProfile,
  ThemeMode,
  TrackedApplication,
} from '../types/scholarship';

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  favourites: string[];
  toggleFavourite: (id: string) => void;
  compareIds: string[];
  toggleCompare: (id: string) => { added: boolean; limitReached: boolean };
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  profile: StudentProfile;
  setProfile: (profile: StudentProfile) => void;
  hasCheckedEligibility: boolean;
  setHasCheckedEligibility: (val: boolean) => void;
  resetEligibilityProfile: () => void;
  checklists: Record<string, string[]>;
  toggleDocumentChecked: (scholarshipId: string, docName: string) => void;
  trackedApps: TrackedApplication[];
  upsertTrackedApp: (
    scholarshipId: string,
    status: ApplicationStatus,
    portalRefId?: string,
    notes?: string
  ) => void;
  removeTrackedApp: (scholarshipId: string) => void;
  reminders: DeadlineReminder[];
  addReminder: (reminder: Omit<DeadlineReminder, 'id'>) => void;
  removeReminder: (id: string) => void;
  feedbackHistory: FeedbackSubmission[];
  addFeedbackSubmission: (entry: Omit<FeedbackSubmission, 'id' | 'submittedAt'>) => FeedbackSubmission;
}

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  studentName: '',
  state: 'Karnataka',
  district: 'Bengaluru Urban',
  educationLevel: 'Undergraduate (UG)',
  course: 'Engineering & Technology',
  academicYear: '1st Year (Fresh)',
  marksPercent: 78,
  annualIncomeINR: 180000,
  category: 'OBC (Cat-1 / 2A / 3A / 3B)',
  gender: 'Any',
  isFarmerWard: false,
  isLabourWard: false,
  isGovtSchoolStudent: false,
};

const STORAGE_KEYS = {
  theme: 'myscholarship_theme_v1',
  lang: 'myscholarship_lang_v1',
  favs: 'myscholarship_favs_v1',
  compare: 'myscholarship_compare_v1',
  profile: 'myscholarship_profile_v1',
  checked: 'myscholarship_checked_flag_v1',
  checklists: 'myscholarship_checklists_v1',
  tracker: 'myscholarship_tracker_v1',
  reminders: 'myscholarship_reminders_v1',
  feedback: 'myscholarship_feedback_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, 'light')
  );
  const [language, setLanguageState] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.lang, 'en')
  );
  const [favourites, setFavourites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favs, ['karnataka-vidyasiri-obc', 'central-csss-nsp'])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.compare, [
      'karnataka-ssp-sc-st-postmatric',
      'karnataka-vidyasiri-obc',
    ])
  );
  const [profile, setProfileState] = useState<StudentProfile>(() =>
    readStorage<StudentProfile>(STORAGE_KEYS.profile, DEFAULT_STUDENT_PROFILE)
  );
  const [hasCheckedEligibility, setHasCheckedEligibilityState] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.checked, false)
  );
  const [checklists, setChecklists] = useState<Record<string, string[]>>(() =>
    readStorage<Record<string, string[]>>(STORAGE_KEYS.checklists, {})
  );
  const [trackedApps, setTrackedApps] = useState<TrackedApplication[]>(() =>
    readStorage<TrackedApplication[]>(STORAGE_KEYS.tracker, [])
  );
  const [reminders, setReminders] = useState<DeadlineReminder[]>(() =>
    readStorage<DeadlineReminder[]>(STORAGE_KEYS.reminders, [])
  );
  const [feedbackHistory, setFeedbackHistory] = useState<FeedbackSubmission[]>(() =>
    readStorage<FeedbackSubmission[]>(STORAGE_KEYS.feedback, [])
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.favs, JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.checked, JSON.stringify(hasCheckedEligibility));
  }, [hasCheckedEligibility]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.checklists, JSON.stringify(checklists));
  }, [checklists]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.tracker, JSON.stringify(trackedApps));
  }, [trackedApps]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.reminders, JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(feedbackHistory));
  }, [feedbackHistory]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const setLanguage = (lang: Language) => setLanguageState(lang);

  const toggleFavourite = (id: string) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      setCompareIds((prev) => prev.filter((item) => item !== id));
      return { added: false, limitReached: false };
    }
    if (compareIds.length >= 3) {
      return { added: false, limitReached: true };
    }
    setCompareIds((prev) => [...prev, id]);
    return { added: true, limitReached: false };
  };

  const removeFromCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => setCompareIds([]);

  const setProfile = (next: StudentProfile) => setProfileState(next);
  const setHasCheckedEligibility = (val: boolean) => setHasCheckedEligibilityState(val);

  const resetEligibilityProfile = () => {
    setProfileState(DEFAULT_STUDENT_PROFILE);
    setHasCheckedEligibilityState(false);
  };

  const toggleDocumentChecked = (scholarshipId: string, docName: string) => {
    setChecklists((prev) => {
      const existing = prev[scholarshipId] || [];
      const updated = existing.includes(docName)
        ? existing.filter((d) => d !== docName)
        : [...existing, docName];
      return { ...prev, [scholarshipId]: updated };
    });
  };

  const upsertTrackedApp = (
    scholarshipId: string,
    status: ApplicationStatus,
    portalRefId?: string,
    notes?: string
  ) => {
    setTrackedApps((prev) => {
      const idx = prev.findIndex((item) => item.scholarshipId === scholarshipId);
      const now = new Date().toISOString().split('T')[0];
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = {
          scholarshipId,
          status,
          portalRefId: portalRefId !== undefined ? portalRefId : copy[idx].portalRefId,
          notes: notes !== undefined ? notes : copy[idx].notes,
          updatedAt: now,
        };
        return copy;
      }
      return [
        {
          scholarshipId,
          status,
          portalRefId: portalRefId || '',
          notes: notes || '',
          updatedAt: now,
        },
        ...prev,
      ];
    });
  };

  const removeTrackedApp = (scholarshipId: string) => {
    setTrackedApps((prev) => prev.filter((item) => item.scholarshipId !== scholarshipId));
  };

  const addReminder = (reminder: Omit<DeadlineReminder, 'id'>) => {
    const newItem: DeadlineReminder = {
      ...reminder,
      id: `rem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    };
    setReminders((prev) =>
      [...prev, newItem].sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    );
  };

  const removeReminder = (id: string) => {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  };

  const addFeedbackSubmission = (
    entry: Omit<FeedbackSubmission, 'id' | 'submittedAt'>
  ): FeedbackSubmission => {
    const record: FeedbackSubmission = {
      ...entry,
      id: `fb_${Date.now()}`,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setFeedbackHistory((prev) => [record, ...prev]);
    return record;
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        setLanguage,
        favourites,
        toggleFavourite,
        compareIds,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        profile,
        setProfile,
        hasCheckedEligibility,
        setHasCheckedEligibility,
        resetEligibilityProfile,
        checklists,
        toggleDocumentChecked,
        trackedApps,
        upsertTrackedApp,
        removeTrackedApp,
        reminders,
        addReminder,
        removeReminder,
        feedbackHistory,
        addFeedbackSubmission,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
