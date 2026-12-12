import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { RoutePath } from '../components/Navbar';

interface LegalPageProps {
  navigate: (to: RoutePath) => void;
}

export function PrivacyPage({ navigate }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-[#0D152B]">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
          Effective Date: December 2026
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white">
          Privacy Policy
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              1. Zero Mandatory Registration &amp; Local Processing
            </h2>
            <p className="mt-2">
              MyScholarship is designed as an open public discovery tool. You do not need to create an account or sign in to search scholarships, run eligibility matching, save favourites, or track document checklists.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              2. Sensitive Personal Identifiers Not Collected
            </h2>
            <p className="mt-2">
              We strictly do NOT ask for, collect, or store Aadhaar numbers, PAN numbers, bank account details, RD certificate uploads, or government portal passwords. All official applications and KYC checks happen exclusively on official government websites (such as ssp.postmatric.karnataka.gov.in and scholarships.gov.in).
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              3. Browser Storage (localStorage)
            </h2>
            <p className="mt-2">
              To preserve your convenience across page reloads without requiring a user account, MyScholarship stores your theme preference, selected language (English/Kannada), eligibility inputs, saved favourites, comparison list, document checklists, and deadline reminders locally inside your own browser’s localStorage. You can clear this data at any time via your browser settings or the “Reset Profile” control.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              4. External Official Links
            </h2>
            <p className="mt-2">
              Clicking official application links directs you to third-party government or institutional portals governed by their respective privacy policies and security standards.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}

export function DisclaimerPage({ navigate }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-[#0D152B]">
        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
          Public Information Notice
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white">
          Official Disclaimer
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              1. Independent Portal — Not a Government Website
            </h2>
            <p className="mt-2">
              MyScholarship is an independent educational discovery portal. It is NOT affiliated with, endorsed by, or operated by the Government of Karnataka (SSP, BCWD, Social Welfare, DOM, KLWB), the Government of India (National Scholarship Portal, Ministry of Education, AICTE, DST), or any other public authority.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              2. No Guarantee of Approval or Disbursement
            </h2>
            <p className="mt-2">
              Matching as “Eligible” on MyScholarship provides indicative guidance only based on publicly available eligibility criteria. We never guarantee scholarship approval, merit rank selection, document acceptance, or Direct Benefit Transfer (DBT) disbursement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              3. Illustrative Sample Records &amp; Stories
            </h2>
            <p className="mt-2">
              Certain entries labeled “Sample Record (Illustrative)” and the student stories on the homepage are representative examples created to demonstrate multi-state filtering and application workflows. They do not represent active government circulars or guaranteed outcomes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              4. Verify Official Notifications
            </h2>
            <p className="mt-2">
              Government income ceilings, merit percentiles, document rules, and closing deadlines change every academic year. Always check the official `.gov.in` or agency portal link provided on each scholarship page before submitting an application.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
