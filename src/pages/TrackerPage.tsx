import React, { useState } from 'react';
import {
  Bell,
  BookmarkCheck,
  CalendarPlus,
  ClipboardList,
  Download,
  ExternalLink,
  GitCompareArrows,
  Trash2,
} from 'lucide-react';
import { RoutePath } from '../components/Navbar';
import { ScholarshipCard } from '../components/ScholarshipCard';
import { SCHOLARSHIPS } from '../data/scholarships';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';
import { ApplicationStatus } from '../types/scholarship';
import { formatINR } from '../utils/eligibilityEngine';

interface TrackerPageProps {
  initialTab?: 'favourites' | 'compare' | 'applications' | 'reminders';
  navigate: (to: RoutePath) => void;
}

const STATUS_OPTIONS: ApplicationStatus[] = [
  'Researching',
  'Gathering Documents',
  'Submitted on Portal',
  'Under Verification',
  'Completed / Disbursed',
];

function downloadIcsReminder(title: string, dueDate: string, note: string) {
  const cleanDate = dueDate.replace(/-/g, '');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MyScholarship//Student Reminder//EN',
    'BEGIN:VEVENT',
    `UID:myscholarship-${Date.now()}@myscholarship.local`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `SUMMARY:${title.replace(/,/g, '\\,')}`,
    `DESCRIPTION:${note.replace(/,/g, '\\,')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `scholarship-reminder-${cleanDate}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function TrackerPage({ initialTab = 'favourites', navigate }: TrackerPageProps) {
  const {
    language,
    favourites,
    compareIds,
    removeFromCompare,
    clearCompare,
    trackedApps,
    upsertTrackedApp,
    removeTrackedApp,
    checklists,
    reminders,
    addReminder,
    removeReminder,
  } = useApp();

  const copy = getCopy(language);
  const [activeTab, setActiveTab] = useState<
    'favourites' | 'compare' | 'applications' | 'reminders'
  >(initialTab);

  // Add Application Form State
  const [selectedSchemeId, setSelectedSchemeId] = useState(SCHOLARSHIPS[0].id);

  // Add Reminder Form State
  const [remTitle, setRemTitle] = useState('');
  const [remDate, setRemDate] = useState('');
  const [remPriority, setRemPriority] = useState<'High' | 'Medium' | 'Normal'>('High');
  const [remNote, setRemNote] = useState('');
  const [remError, setRemError] = useState<string | null>(null);

  const favScholarships = SCHOLARSHIPS.filter((s) => favourites.includes(s.id));
  const compareScholarships = SCHOLARSHIPS.filter((s) => compareIds.includes(s.id));

  const handleAddTracker = () => {
    upsertTrackedApp(selectedSchemeId, 'Researching');
  };

  const handleCreateReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remTitle.trim() || !remDate) {
      setRemError('Please enter both a reminder title and a target date.');
      return;
    }
    setRemError(null);
    addReminder({
      title: remTitle.trim(),
      dueDate: remDate,
      priority: remPriority,
      note: remNote.trim() || 'Check official scholarship portal status.',
    });
    setRemTitle('');
    setRemDate('');
    setRemNote('');
  };

  const getDaysRemaining = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
          Private Browser Workspace · No Account Required
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {copy.tracker.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {copy.tracker.subtitle}
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Student workspace sections"
        className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
      >
        {[
          {
            id: 'favourites',
            label: `${copy.tracker.tabs.favourites} (${favScholarships.length})`,
            icon: BookmarkCheck,
          },
          {
            id: 'compare',
            label: `${copy.tracker.tabs.compare} (${compareScholarships.length}/3)`,
            icon: GitCompareArrows,
          },
          {
            id: 'applications',
            label: `${copy.tracker.tabs.applications} (${trackedApps.length})`,
            icon: ClipboardList,
          },
          {
            id: 'reminders',
            label: `${copy.tracker.tabs.reminders} (${reminders.length})`,
            icon: Bell,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() =>
                setActiveTab(
                  tab.id as 'favourites' | 'compare' | 'applications' | 'reminders'
                )
              }
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white text-slate-950 shadow-sm dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: SAVED FAVOURITES */}
      {activeTab === 'favourites' && (
        <div className="mt-8">
          {favScholarships.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {favScholarships.map((s) => (
                <ScholarshipCard
                  key={s.id}
                  scholarship={s}
                  onSelect={(id) => navigate({ page: 'scholarship', id })}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#0D152B]">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                No saved scholarships yet
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Browse Explore Scholarships and click “Save” on any scheme to keep it here.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'explore' })}
                className="mt-5 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-600"
              >
                Explore Scholarships
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: COMPARE SCHOLARSHIPS */}
      {activeTab === 'compare' && (
        <div className="mt-8">
          {compareScholarships.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Comparing {compareScholarships.length} of up to 3 scholarships side-by-side.
                </p>
                <button
                  type="button"
                  onClick={clearCompare}
                  className="text-xs font-semibold text-rose-700 hover:underline dark:text-rose-400"
                >
                  Clear Compare List
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D152B]">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
                      <th className="w-48 p-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Comparison Attribute
                      </th>
                      {compareScholarships.map((s) => (
                        <th key={s.id} className="p-4 align-top">
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => navigate({ page: 'scholarship', id: s.id })}
                              className="text-left font-display text-sm font-bold text-slate-950 hover:text-blue-700 dark:text-white dark:hover:text-blue-400"
                            >
                              {s.title}
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${s.title} from comparison`}
                              onClick={() => removeFromCompare(s.id)}
                              className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs dark:divide-slate-800">
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Record Status
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 text-slate-700 dark:text-slate-200">
                          {s.recordType === 'official'
                            ? 'Official Govt Scheme'
                            : 'Sample Record (Illustrative)'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Provider / Portal
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 text-slate-700 dark:text-slate-200">
                          {s.providerName}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Estimated Benefit
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 font-mono font-semibold text-slate-950 tabular-nums dark:text-white">
                          {formatINR(s.estimatedAnnualBenefitINR)}/yr
                          <p className="mt-1 font-sans font-normal text-slate-500 dark:text-slate-400">
                            {s.benefitsSummary}
                          </p>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Annual Income Limit
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 font-mono font-semibold text-slate-950 tabular-nums dark:text-white">
                          {s.eligibility.maxAnnualIncomeINR === null
                            ? 'No Cap'
                            : formatINR(s.eligibility.maxAnnualIncomeINR)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Min Academic Marks
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 font-mono text-slate-900 tabular-nums dark:text-slate-100">
                          {s.eligibility.minMarksPercent === 0
                            ? 'Pass'
                            : `${s.eligibility.minMarksPercent}%`}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        States Supported
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 text-slate-700 dark:text-slate-300">
                          {s.eligibility.states.join(', ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Eligible Categories
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 text-slate-700 dark:text-slate-300">
                          {s.eligibility.categories.join(', ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Required Documents
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4 font-mono text-slate-700 tabular-nums dark:text-slate-300">
                          {s.requiredDocuments.length} items
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">
                        Official Portal Link
                      </td>
                      {compareScholarships.map((s) => (
                        <td key={s.id} className="p-4">
                          <a
                            href={s.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
                          >
                            <span>Visit Portal</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#0D152B]">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                No schemes selected for comparison
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Click “Compare” on up to 3 scholarship cards to view benefits, income caps, and documents side-by-side.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'explore' })}
                className="mt-5 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-600"
              >
                Explore Scholarships
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: APPLICATION PROGRESS TRACKER */}
      {activeTab === 'applications' && (
        <div className="mt-8 space-y-6">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-end dark:border-slate-800 dark:bg-[#0D152B]">
            <div className="flex-1">
              <label
                htmlFor="add-tracker-select"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Add Scholarship to Your Application Progress Tracker
              </label>
              <select
                id="add-tracker-select"
                value={selectedSchemeId}
                onChange={(e) => setSelectedSchemeId(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {SCHOLARSHIPS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={handleAddTracker}
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-600 whitespace-nowrap"
            >
              Add to Tracker
            </button>
          </div>

          {trackedApps.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {trackedApps.map((app) => {
                const scheme = SCHOLARSHIPS.find((s) => s.id === app.scholarshipId);
                if (!scheme) return null;
                const doneDocs = (checklists[scheme.id] || []).length;
                const totalDocs = scheme.requiredDocuments.length;
                const pct = totalDocs > 0 ? Math.round((doneDocs / totalDocs) * 100) : 0;

                return (
                  <div
                    key={app.scholarshipId}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'scholarship', id: scheme.id })}
                          className="text-left font-display text-base font-bold text-slate-950 hover:text-blue-700 dark:text-white dark:hover:text-blue-400"
                        >
                          {scheme.title}
                        </button>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {scheme.portalName} · Updated {app.updatedAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${scheme.title} from tracker`}
                        onClick={() => removeTrackedApp(scheme.id)}
                        className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Document Checklist Progress */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-600 dark:text-slate-300">
                          Document Checklist Readiness
                        </span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                          {doneDocs}/{totalDocs} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`status-${scheme.id}`}
                          className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                        >
                          Application Stage
                        </label>
                        <select
                          id={`status-${scheme.id}`}
                          value={app.status}
                          onChange={(e) =>
                            upsertTrackedApp(
                              scheme.id,
                              e.target.value as ApplicationStatus,
                              app.portalRefId,
                              app.notes
                            )
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`ref-${scheme.id}`}
                          className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                        >
                          Local Reference / Ack ID (Optional)
                        </label>
                        <input
                          id={`ref-${scheme.id}`}
                          type="text"
                          value={app.portalRefId}
                          onChange={(e) =>
                            upsertTrackedApp(
                              scheme.id,
                              app.status,
                              e.target.value,
                              app.notes
                            )
                          }
                          placeholder="e.g., SSP-2026-XXXX"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="mt-3">
                      <label
                        htmlFor={`notes-${scheme.id}`}
                        className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                      >
                        Personal Notes
                      </label>
                      <input
                        id={`notes-${scheme.id}`}
                        type="text"
                        value={app.notes}
                        onChange={(e) =>
                          upsertTrackedApp(
                            scheme.id,
                            app.status,
                            app.portalRefId,
                            e.target.value
                          )
                        }
                        placeholder="e.g., Get bonafide signed by college office on Monday"
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#0D152B]">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                No tracked applications yet
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Select any scholarship above or click “Track Application” on a scheme details page to track documents and submission progress.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: DEADLINE REMINDERS */}
      {activeTab === 'reminders' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateReminder}
            className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-[#0D152B]"
          >
            <div className="flex items-center gap-2">
              <CalendarPlus className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Create Deadline Reminder
              </h2>
            </div>

            {remError && (
              <p className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-400" role="alert">
                {remError}
              </p>
            )}

            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="rem-title" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Reminder Title *
                </label>
                <input
                  id="rem-title"
                  type="text"
                  value={remTitle}
                  onChange={(e) => setRemTitle(e.target.value)}
                  placeholder="e.g., Submit Vidyasiri e-Attestation"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rem-date" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Due Date *
                  </label>
                  <input
                    id="rem-date"
                    type="date"
                    value={remDate}
                    onChange={(e) => setRemDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="rem-prio" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Priority
                  </label>
                  <select
                    id="rem-prio"
                    value={remPriority}
                    onChange={(e) =>
                      setRemPriority(e.target.value as 'High' | 'Medium' | 'Normal')
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Normal">Normal</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="rem-note" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Note (Optional)
                </label>
                <input
                  id="rem-note"
                  type="text"
                  value={remNote}
                  onChange={(e) => setRemNote(e.target.value)}
                  placeholder="e.g., Carry RD Caste/Income certificate & Aadhaar"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-4 py-2.5 text-xs font-semibold text-white hover:from-blue-600 hover:to-violet-600"
              >
                Save Reminder
              </button>
            </div>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {reminders.length > 0 ? (
              reminders.map((rem) => {
                const days = getDaysRemaining(rem.dueDate);
                return (
                  <div
                    key={rem.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0D152B]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-blue-700 dark:text-blue-400">
                          {rem.priority} Priority
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{rem.dueDate}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                          {days > 0
                            ? `${days} days left`
                            : days === 0
                            ? 'Due today'
                            : `${Math.abs(days)} days past`}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold text-slate-950 dark:text-white">
                        {rem.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {rem.note}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => downloadIcsReminder(rem.title, rem.dueDate, rem.note)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Export .ICS</span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete reminder ${rem.title}`}
                        onClick={() => removeReminder(rem.id)}
                        className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:text-rose-600 dark:border-slate-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0D152B]">
                <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  No deadline reminders saved
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  Add target dates for SSP, NSP, e-Attestation, or bank NPCI seeding and export them directly to your calendar.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
