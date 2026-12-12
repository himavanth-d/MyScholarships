import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  GitCompareArrows,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import { EligibilityMatch, Scholarship } from '../types/scholarship';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';
import { formatINR } from '../utils/eligibilityEngine';

interface ScholarshipCardProps {
  scholarship: Scholarship;
  match?: EligibilityMatch;
  onSelect: (id: string) => void;
}

export function ScholarshipCard({ scholarship, match, onSelect }: ScholarshipCardProps) {
  const { language, favourites, toggleFavourite, compareIds, toggleCompare } = useApp();
  const copy = getCopy(language);
  const [compareNotice, setCompareNotice] = useState(false);

  const isSaved = favourites.includes(scholarship.id);
  const isComparing = compareIds.includes(scholarship.id);
  const title = language === 'kn' && scholarship.titleKn ? scholarship.titleKn : scholarship.title;
  const summary =
    language === 'kn' && scholarship.summaryKn ? scholarship.summaryKn : scholarship.summary;

  const handleCompareClick = () => {
    const res = toggleCompare(scholarship.id);
    if (res.limitReached) {
      setCompareNotice(true);
      setTimeout(() => setCompareNotice(false), 2500);
    }
  };

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-150 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0D152B] dark:hover:border-blue-700/70">
      <div>
        {/* Zero-pill unboxed metadata kicker */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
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
          <span>{scholarship.eligibility.states.join(', ')}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{scholarship.lastVerified}</span>
        </div>

        {/* Title */}
        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-slate-950 dark:text-white">
          <button
            type="button"
            onClick={() => onSelect(scholarship.id)}
            className="text-left hover:text-blue-700 dark:hover:text-blue-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {title}
          </button>
        </h3>

        <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          {scholarship.providerName}
        </p>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
          {summary}
        </p>

        {/* Key Structured Facts (Tabular Numbers, Clean Divider) */}
        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-xs dark:border-slate-800/80">
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Estimated Benefit</dt>
            <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950 tabular-nums dark:text-slate-100">
              {formatINR(scholarship.estimatedAnnualBenefitINR)}/yr
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Income Limit</dt>
            <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950 tabular-nums dark:text-slate-100">
              {scholarship.eligibility.maxAnnualIncomeINR === null
                ? 'No Limit'
                : `<= ${formatINR(scholarship.eligibility.maxAnnualIncomeINR)}`}
            </dd>
          </div>
        </dl>

        {/* Optional Eligibility Status Explanation */}
        {match && (
          <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800/80">
            <div className="flex items-start gap-2 text-xs">
              {match.status === 'eligible' && (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              )}
              {match.status === 'conditional' && (
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
              )}
              {match.status === 'not-eligible' && (
                <XCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                  aria-hidden="true"
                />
              )}
              <div>
                <p
                  className={`font-semibold ${
                    match.status === 'eligible'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : match.status === 'conditional'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {match.status === 'eligible'
                    ? 'Eligible Match'
                    : match.status === 'conditional'
                    ? 'Conditional / Verification Needed'
                    : 'Not Eligible'}
                </p>
                <p className="mt-0.5 text-slate-600 dark:text-slate-300">{match.summaryReason}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleFavourite(scholarship.id)}
            aria-pressed={isSaved}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              isSaved
                ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isSaved ? copy.common.saved : copy.common.save}</span>
          </button>

          <button
            type="button"
            onClick={handleCompareClick}
            aria-pressed={isComparing}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              isComparing
                ? 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isComparing ? copy.common.comparing : copy.common.compare}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelect(scholarship.id)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap"
        >
          <span>{copy.common.viewDetails}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {compareNotice && (
        <p className="mt-2 text-xs font-medium text-amber-700 dark:text-amber-400" role="status">
          Compare list is full (max 3 schemes). Remove one in Tracker to add another.
        </p>
      )}
    </article>
  );
}
