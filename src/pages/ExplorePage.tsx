import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { RoutePath } from '../components/Navbar';
import { ScholarshipCard } from '../components/ScholarshipCard';
import {
  COURSE_STREAMS,
  EDUCATION_LEVELS,
  INCOME_FILTER_OPTIONS,
  INDIAN_STATES,
  SOCIAL_CATEGORIES,
} from '../data/locations';
import { SCHOLARSHIPS } from '../data/scholarships';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';
import { evaluateScholarshipEligibility } from '../utils/eligibilityEngine';

interface ExplorePageProps {
  navigate: (to: RoutePath) => void;
}

export function ExplorePage({ navigate }: ExplorePageProps) {
  const { language, profile, hasCheckedEligibility } = useApp();
  const copy = getCopy(language);

  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [courseFilter, setCourseFilter] = useState('All');
  const [incomeFilter, setIncomeFilter] = useState('any');
  const [providerFilter, setProviderFilter] = useState('All');
  const [onlyMyMatches, setOnlyMyMatches] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'benefit-desc' | 'income-asc'>('featured');

  const clearAll = () => {
    setQuery('');
    setStateFilter('All');
    setCategoryFilter('All');
    setLevelFilter('All');
    setCourseFilter('All');
    setIncomeFilter('any');
    setProviderFilter('All');
    setOnlyMyMatches(false);
    setSortBy('featured');
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const evaluated = SCHOLARSHIPS.map((scholarship) => ({
      scholarship,
      match: hasCheckedEligibility
        ? evaluateScholarshipEligibility(scholarship, profile)
        : undefined,
    }));

    const filtered = evaluated.filter(({ scholarship, match }) => {
      if (q) {
        const haystack = [
          scholarship.title,
          scholarship.titleKn || '',
          scholarship.shortDepartment,
          scholarship.providerName,
          scholarship.summary,
          scholarship.portalName,
          ...scholarship.eligibility.courses,
          ...scholarship.eligibility.states,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (stateFilter !== 'All') {
        if (
          !scholarship.eligibility.states.includes('All India') &&
          !scholarship.eligibility.states.includes(stateFilter)
        ) {
          return false;
        }
      }

      if (categoryFilter !== 'All') {
        if (!scholarship.eligibility.categories.includes(categoryFilter as never)) {
          return false;
        }
      }

      if (levelFilter !== 'All') {
        if (!scholarship.eligibility.educationLevels.includes(levelFilter as never)) {
          return false;
        }
      }

      if (courseFilter !== 'All') {
        if (
          !scholarship.eligibility.courses.includes('All Streams / General') &&
          !scholarship.eligibility.courses.includes(courseFilter as never)
        ) {
          return false;
        }
      }

      if (incomeFilter !== 'any') {
        const userIncome = Number(incomeFilter);
        if (
          scholarship.eligibility.maxAnnualIncomeINR !== null &&
          userIncome > scholarship.eligibility.maxAnnualIncomeINR
        ) {
          return false;
        }
      }

      if (providerFilter !== 'All') {
        if (providerFilter === 'karnataka' && scholarship.providerType !== 'karnataka-govt') {
          return false;
        }
        if (providerFilter === 'central' && scholarship.providerType !== 'central-govt') {
          return false;
        }
        if (providerFilter === 'sample' && scholarship.recordType !== 'sample') {
          return false;
        }
      }

      if (onlyMyMatches && match && match.status === 'not-eligible') {
        return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'benefit-desc') {
        return b.scholarship.estimatedAnnualBenefitINR - a.scholarship.estimatedAnnualBenefitINR;
      }
      if (sortBy === 'income-asc') {
        const aInc = a.scholarship.eligibility.maxAnnualIncomeINR ?? Number.MAX_SAFE_INTEGER;
        const bInc = b.scholarship.eligibility.maxAnnualIncomeINR ?? Number.MAX_SAFE_INTEGER;
        return aInc - bInc;
      }
      // Featured & Official first
      if (a.scholarship.recordType !== b.scholarship.recordType) {
        return a.scholarship.recordType === 'official' ? -1 : 1;
      }
      if (Boolean(a.scholarship.featured) !== Boolean(b.scholarship.featured)) {
        return a.scholarship.featured ? -1 : 1;
      }
      return b.scholarship.estimatedAnnualBenefitINR - a.scholarship.estimatedAnnualBenefitINR;
    });

    return filtered;
  }, [
    query,
    stateFilter,
    categoryFilter,
    levelFilter,
    courseFilter,
    incomeFilter,
    providerFilter,
    onlyMyMatches,
    sortBy,
    hasCheckedEligibility,
    profile,
  ]);

  const hasActiveFilters =
    query !== '' ||
    stateFilter !== 'All' ||
    categoryFilter !== 'All' ||
    levelFilter !== 'All' ||
    courseFilter !== 'All' ||
    incomeFilter !== 'any' ||
    providerFilter !== 'All' ||
    onlyMyMatches;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
          Verified Schemes &amp; Clearly Labeled Sample Records
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {copy.explore.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {copy.explore.subtitle}
        </p>
      </div>

      {/* Search & Filters Panel */}
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D152B]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search scholarships"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.explore.searchPlaceholder}
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <label htmlFor="sort-select" className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'benefit-desc' | 'income-asc')
                }
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="featured">Official &amp; Featured First</option>
                <option value="benefit-desc">Highest Estimated Benefit</option>
                <option value="income-asc">Lowest Income Ceiling</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.explore.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Multi-Facet Dropdowns */}
        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 dark:border-slate-800">
          <div>
            <label htmlFor="filter-state" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              State
            </label>
            <select
              id="filter-state"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All States</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-category" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Category
            </label>
            <select
              id="filter-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All Categories</option>
              {SOCIAL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-level" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Education Level
            </label>
            <select
              id="filter-level"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All Levels</option>
              {EDUCATION_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-course" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Course / Stream
            </label>
            <select
              id="filter-course"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All Courses</option>
              {COURSE_STREAMS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-income" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Family Income
            </label>
            <select
              id="filter-income"
              value={incomeFilter}
              onChange={(e) => setIncomeFilter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {INCOME_FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-provider" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Scholarship Provider
            </label>
            <select
              id="filter-provider"
              value={providerFilter}
              onChange={(e) => setProviderFilter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All Providers</option>
              <option value="karnataka">Karnataka Govt (SSP / KLWB)</option>
              <option value="central">Central Govt (NSP / AICTE / DST)</option>
              <option value="sample">Illustrative Sample Records</option>
            </select>
          </div>
        </div>

        {hasCheckedEligibility && (
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={onlyMyMatches}
                onChange={(e) => setOnlyMyMatches(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-blue-700"
              />
              <span>Show only schemes eligible/conditional for my saved Eligibility Profile</span>
            </label>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {copy.explore.showingPrefix}{' '}
          <span className="font-mono font-bold text-slate-950 tabular-nums dark:text-white">
            {results.length}
          </span>{' '}
          {copy.explore.schemesWord}
        </p>
      </div>

      {/* Results Grid or Empty State */}
      {results.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map(({ scholarship, match }) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              match={match}
              onSelect={(id) => navigate({ page: 'scholarship', id })}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#0D152B]">
          <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            No scholarships matched your current filters
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
            Try clearing one or more filters (such as income bracket or specific course stream) to view All-India Central and Karnataka schemes.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.explore.clearFilters}</span>
          </button>
        </div>
      )}
    </div>
  );
}
