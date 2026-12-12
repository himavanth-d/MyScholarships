import React, { useState } from 'react';
import { Menu, Moon, Sun, X, Globe, BookmarkCheck, GitCompareArrows } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';

export type RoutePath =
  | { page: 'home' }
  | { page: 'explore' }
  | { page: 'eligibility' }
  | { page: 'scholarship'; id: string }
  | { page: 'tracker'; tab?: 'favourites' | 'compare' | 'applications' | 'reminders' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'privacy' }
  | { page: 'disclaimer' };

interface NavbarProps {
  currentRoute: RoutePath;
  navigate: (to: RoutePath) => void;
}

export function Navbar({ currentRoute, navigate }: NavbarProps) {
  const { theme, toggleTheme, language, setLanguage, favourites, compareIds } = useApp();
  const copy = getCopy(language);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; route: RoutePath; match: RoutePath['page'] }[] = [
    { label: copy.nav.explore, route: { page: 'explore' }, match: 'explore' },
    { label: copy.nav.eligibility, route: { page: 'eligibility' }, match: 'eligibility' },
    { label: copy.nav.tracker, route: { page: 'tracker' }, match: 'tracker' },
    { label: copy.nav.about, route: { page: 'about' }, match: 'about' },
    { label: copy.nav.contact, route: { page: 'contact' }, match: 'contact' },
  ];

  const handleNav = (route: RoutePath) => {
    setMobileOpen(false);
    navigate(route);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060B19]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className="font-display text-xl font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 hover:text-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-white dark:hover:text-blue-400"
          >
            {copy.brand}
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {navItems.map((item) => {
              const isActive = currentRoute.page === item.match;
              return (
                <button
                  key={item.match}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'text-blue-700 font-semibold dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-blue-600 dark:bg-blue-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav({ page: 'eligibility' })}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:from-blue-600 hover:to-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
            >
              {copy.nav.cta}
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#0D152B]">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleNav({ page: 'home' })}
                className={`flex h-11 items-center rounded-lg px-3 text-left text-sm font-medium ${
                  currentRoute.page === 'home'
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {copy.nav.home}
              </button>
              {navItems.map((item) => (
                <button
                  key={item.match}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`flex h-11 items-center rounded-lg px-3 text-left text-sm font-medium ${
                    currentRoute.page === item.match
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav({ page: 'eligibility' })}
                className="mt-2 flex h-11 items-center justify-center rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-4 text-sm font-semibold text-white"
              >
                {copy.nav.cta}
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Non-sticky Workspace Utility Strip (Language, Theme, Saved/Compare quick jump) */}
      <div className="border-b border-slate-200/70 bg-slate-100/70 dark:border-slate-800/70 dark:bg-[#0B1224]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => handleNav({ page: 'tracker', tab: 'favourites' })}
              className="inline-flex items-center gap-1.5 font-medium hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {copy.tracker.tabs.favourites} ({favourites.length})
              </span>
            </button>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => handleNav({ page: 'tracker', tab: 'compare' })}
              className="inline-flex items-center gap-1.5 font-medium hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {copy.common.compare} ({compareIds.length}/3)
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Bilingual Switch */}
            <div
              role="group"
              aria-label="Language selection"
              className="inline-flex items-center rounded-md border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
            >
              <Globe className="mx-1.5 h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('kn')}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  language === 'kn'
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>

            {/* Light / Dark Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.common.darkMode}</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>{copy.common.lightMode}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
