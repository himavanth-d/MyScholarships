import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BellPlus,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  GitCompareArrows,
  XCircle,
} from 'lucide-react';
import { RoutePath } from '../components/Navbar';
import { SCHOLARSHIPS } from '../data/scholarships';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';
import { evaluateScholarshipEligibility, formatINR } from '../utils/eligibilityEngine';

interface ScholarshipDetailPageProps {
  scholarshipId: string;
  navigate: (to: RoutePath) => void;
}

export function ScholarshipDetailPage({ scholarshipId, navigate }: ScholarshipDetailPageProps) {
  const {
    language,
    favourites,
    toggleFavourite,
    compareIds,
    toggleCompare,
    profile,
    hasCheckedEligibility,
    checklists,
    toggleDocumentChecked,
    trackedApps,
    upsertTrackedApp,
    addReminder,
  } = useApp();

  const copy = getCopy(language);
  const scholarship = SCHOLARSHIPS.find((s) => s.id === scholarshipId);
  const [reminderDate, setReminderDate] = useState('');
  const [reminderAdded, setReminderAdded] = useState(false);
  const [trackerToast, setTrackerToast] = useState(false);
  const [compareLimitMsg, setCompareLimitMsg] = useState(false);

  if (!scholarship) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
          Scholarship record not found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          The requested scholarship could not be found in our directory.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'explore' })}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Explore Scholarships</span>
        </button>
      </div>
    );
  }

  const title = language === 'kn' && scholarship.titleKn ? scholarship.titleKn : scholarship.title;
  const isSaved = favourites.includes(scholarship.id);
  const isComparing = compareIds.includes(scholarship.id);
  const checkedDocs = checklists[scholarship.id] || [];
  const isTracked = trackedApps.some((t) => t.scholarshipId === scholarship.id);
  const match = hasCheckedEligibility
    ? evaluateScholarshipEligibility(scholarship, profile)
    : null;

  const handleTrack = () => {
    upsertTrackedApp(scholarship.id, 'Researching');
    setTrackerToast(true);
    setTimeout(() => setTrackerToast(false), 3000);
  };

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reminderDate) return;
    addReminder({
      scholarshipId: scholarship.id,
      title: `${scholarship.title} — Portal Check / Submission`,
      dueDate: reminderDate,
      priority: 'High',
      note: `Official portal: ${scholarship.portalName}`,
    });
    setReminderDate('');
    setReminderAdded(true);
    setTimeout(() => setReminderAdded(false), 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Back Breadcrumb */}
      <button
        type="button"
        onClick={() => navigate({ page: 'explore' })}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Explore Scholarships</span>
      </button>

      {/* Top Header Block */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D152B]">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span
            className={
              scholarship.recordType === 'sample'
                ? 'font-semibold text-amber-700 dark:text-amber-400'
                : 'font-semibold text-blue-700 dark:text-blue-400'
            }
          >
            {scholarship.recordType === 'sample'
              ? copy.common.sampleLabel
              : copy.common.officialLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{scholarship.shortDepartment}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            Last verified: {scholarship.lastVerified}
          </span>
        </div>

        <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl dark:text-white">
          {title}
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Administered by {scholarship.providerName} · Portal: {scholarship.portalName}
        </p>

        {/* Action Toolbar */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 dark:border-slate-800">
          <a
            href={scholarship.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-blue-600 hover:to-violet-600 whitespace-nowrap"
          >
            <span>Open Official Portal</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => toggleFavourite(scholarship.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isSaved
                ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Bookmark className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isSaved ? copy.common.saved : 'Save Favourite'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const res = toggleCompare(scholarship.id);
              if (res.limitReached) {
                setCompareLimitMsg(true);
                setTimeout(() => setCompareLimitMsg(false), 2500);
              }
            }}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isComparing
                ? 'border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
            <span>{isComparing ? 'Added to Compare' : 'Add to Compare'}</span>
          </button>

          <button
            type="button"
            onClick={handleTrack}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isTracked
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>{isTracked ? 'Tracked in My Workspace' : 'Track Application'}</span>
          </button>
        </div>

        {compareLimitMsg && (
          <p className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-400" role="status">
            Compare list is full (3/3). Visit Tracker to remove a scheme before adding another.
          </p>
        )}
        {trackerToast && (
          <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400" role="status">
            Added to Application Tracker.{' '}
            <button
              type="button"
              onClick={() => navigate({ page: 'tracker', tab: 'applications' })}
              className="underline font-semibold"
            >
              Open Tracker
            </button>
          </p>
        )}
      </div>

      {/* Main Content 2-Column Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Primary Column */}
        <div className="space-y-8 lg:col-span-8">
          {/* Overview & Benefits */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D152B]">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Scheme Description &amp; Benefits
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {scholarship.description}
            </p>

            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Financial Support Summary
              </p>
              <p className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                {scholarship.benefitsSummary}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {scholarship.benefitsBreakdown.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Eligibility Criteria */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D152B]">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Eligibility Criteria
            </h2>

            <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 text-sm sm:grid-cols-2 dark:border-slate-800">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Eligible States</dt>
                <dd className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                  {scholarship.eligibility.states.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Annual Family Income Limit</dt>
                <dd className="mt-1 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {scholarship.eligibility.maxAnnualIncomeINR === null
                    ? 'No Income Limit'
                    : `Up to ${formatINR(scholarship.eligibility.maxAnnualIncomeINR)}`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Education Levels</dt>
                <dd className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                  {scholarship.eligibility.educationLevels.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Minimum Academic Marks</dt>
                <dd className="mt-1 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {scholarship.eligibility.minMarksPercent === 0
                    ? 'Pass in previous exam'
                    : `${scholarship.eligibility.minMarksPercent}% or equivalent`}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Eligible Categories</dt>
                <dd className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                  {scholarship.eligibility.categories.join(' · ')}
                </dd>
              </div>
            </dl>

            <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {scholarship.eligibilityBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive Required Documents Checklist */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D152B]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Required Documents Checklist
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Check off documents as you gather them — saved automatically in your browser.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                {checkedDocs.length}/{scholarship.requiredDocuments.length} Ready
              </span>
            </div>

            <div className="mt-5 space-y-2.5">
              {scholarship.requiredDocuments.map((doc) => {
                const checked = checkedDocs.includes(doc);
                return (
                  <label
                    key={doc}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 text-sm transition-colors ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDocumentChecked(scholarship.id, doc)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-blue-700"
                    />
                    <span
                      className={
                        checked
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-slate-800 dark:text-slate-200'
                      }
                    >
                      {doc}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Application Process */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D152B]">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Step-by-Step Application Process
            </h2>
            <ol className="mt-5 space-y-4">
              {scholarship.applicationProcess.map((stepText, idx) => (
                <li key={stepText} className="flex items-start gap-3.5 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-900 font-mono text-xs font-bold text-white dark:bg-blue-700">
                    {idx + 1}
                  </span>
                  <p className="pt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {stepText}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Right Sidebar Column */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Deadline & Verification Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              Cycle &amp; Verification Status
            </h3>
            <dl className="mt-4 space-y-3 text-xs">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Deadline / Cycle Note</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {scholarship.deadlineNote}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Last Verified</dt>
                <dd className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {scholarship.lastVerified}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Official Source</dt>
                <dd className="mt-0.5">
                  <a
                    href={scholarship.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400 break-all"
                  >
                    <span>{scholarship.officialUrl}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Personal Match Widget */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              Your Eligibility Match
            </h3>
            {match ? (
              <div className="mt-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  {match.status === 'eligible' && (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-400">
                        Eligible Match
                      </span>
                    </>
                  )}
                  {match.status === 'conditional' && (
                    <>
                      <AlertCircle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      <span className="text-amber-700 dark:text-amber-400">
                        Conditional Match
                      </span>
                    </>
                  )}
                  {match.status === 'not-eligible' && (
                    <>
                      <XCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                      <span className="text-rose-700 dark:text-rose-400">Not Eligible</span>
                    </>
                  )}
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  {match.summaryReason}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  {match.checks.map((c) => (
                    <li key={c.criterion} className="flex items-center justify-between gap-2">
                      <span className="text-slate-600 dark:text-slate-300">{c.criterion}</span>
                      <span
                        className={`font-semibold ${
                          c.passed
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : c.isConditional
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {c.passed ? 'Pass' : c.isConditional ? 'Verify' : 'Fail'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="mt-3">
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Complete the quick eligibility form to see a rule-by-rule breakdown for your academic profile.
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'eligibility' })}
                  className="mt-4 w-full rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  Check My Eligibility
                </button>
              </div>
            )}
          </div>

          {/* Quick Deadline Reminder Form */}
          <form
            onSubmit={handleAddReminder}
            className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]"
          >
            <div className="flex items-center gap-2">
              <BellPlus className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                Set Deadline Reminder
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Save a personal date reminder to your Tracker &amp; export an .ics calendar event.
            </p>
            <label htmlFor="detail-rem-date" className="mt-3 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Target Date
            </label>
            <input
              id="detail-rem-date"
              type="date"
              required
              value={reminderDate}
              onChange={(e) => setReminderDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <button
              type="submit"
              className="mt-3 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              Add to Deadline Reminders
            </button>
            {reminderAdded && (
              <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400" role="status">
                Reminder saved in Tracker.
              </p>
            )}
          </form>

          {/* Non-Guarantee Disclaimer Box */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
            <strong className="font-semibold text-slate-900 dark:text-slate-200">
              Important Notice:
            </strong>{' '}
            MyScholarship does not process applications or guarantee approval. Always verify current government notifications, RD/SATS requirements, and exact closing dates on{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {scholarship.portalName}
            </span>
            .
          </div>
        </aside>
      </div>
    </div>
  );
}
