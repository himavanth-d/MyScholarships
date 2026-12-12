import React from 'react';
import { ExternalLink } from 'lucide-react';
import { RoutePath } from './Navbar';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';

interface FooterProps {
  navigate: (to: RoutePath) => void;
}

export function Footer({ navigate }: FooterProps) {
  const { language, setLanguage, theme, toggleTheme } = useApp();
  const copy = getCopy(language);

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-[#070C1B] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white"
            >
              MyScholarship
            </button>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {language === 'kn'
                ? 'ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತದಾದ್ಯಂತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶಿ.'
                : 'Independent public scholarship discovery portal focused on Karnataka (SSP) and pan-India central schemes (NSP, AICTE, DST).'}
            </p>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Information only · Never guarantees approval · Always verify on official portals.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Portal Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'home' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  {copy.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'explore' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  {copy.nav.explore}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'eligibility' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  {copy.nav.eligibility}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'tracker' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  {copy.nav.tracker}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'about' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  {copy.nav.about}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Official Government Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://ssp.postmatric.karnataka.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  <span>Karnataka SSP Post-Matric</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://ssp.karnataka.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  <span>Karnataka SSP Pre-Matric</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholarships.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  <span>National Scholarship Portal (NSP)</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://online-inspire.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  <span>DST INSPIRE Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Trust, Legal & Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  {copy.nav.contact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'privacy' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'disclaimer' })}
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  Official Disclaimer
                </button>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {language === 'en' ? 'Switch to ಕನ್ನಡ' : 'Switch to English'}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {theme === 'light' ? 'Dark Theme' : 'Light Theme'}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} MyScholarship. Independent Educational Discovery Portal.
          </p>
          <p>
            Not an official government website. Verify all scheme circulars on official portals before applying.
          </p>
        </div>
      </div>
    </footer>
  );
}
