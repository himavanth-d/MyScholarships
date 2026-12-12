import React from 'react';
import { ArrowRight, CheckCircle2, Globe2, Scale, ShieldAlert } from 'lucide-react';
import { RoutePath } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';

interface AboutPageProps {
  navigate: (to: RoutePath) => void;
}

export function AboutPage({ navigate }: AboutPageProps) {
  const { language } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Split */}
      <div className="grid grid-cols-1 items-stretch gap-10 border-b border-slate-200 pb-12 lg:grid-cols-12 dark:border-slate-800">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
            About MyScholarship
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {language === 'kn'
              ? 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಅಂತರವನ್ನು ನಿವಾರಿಸುವ ಸಾರ್ವಜನಿಕ ವೇದಿಕೆ'
              : 'Bridging the Information Gap Between Students and Educational Grants'}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Every academic year, thousands of deserving students across Karnataka and India miss state and central financial aid simply because eligibility criteria, department circulars, and document checklists are scattered across multiple portals and PDF notices.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            MyScholarship was designed to solve this societal challenge with transparent, bilingual, and login-free scholarship discovery — starting with deep coverage of Karnataka’s 31 districts and scaling cleanly across all Indian states.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'eligibility' })}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-600 hover:to-violet-600"
            >
              <span>Try Eligibility Checker</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'contact' })}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              Suggest a Scheme
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
            <ResilientImage
              src="/src/assets/images/about_education_access_1796753105941.jpg"
              alt="Indian student studying at a sunlit wooden desk with textbooks and laptop"
              fallbackTitle="Accessible Educational Opportunity"
              className="h-full w-full object-cover lg:h-full"
            />
          </div>
        </div>
      </div>

      {/* Societal Problem & Core Objectives */}
      <section className="py-12">
        <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
          Why This Matters &amp; Project Objectives
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <Globe2 className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              Eliminate Portal Fragmentation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Students often have to inspect separate portals for Social Welfare, BCWD, Minorities, Labour Welfare, Agriculture (Raitha Vidya Nidhi), AICTE, and NSP. We unify discovery in one clean interface.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <Scale className="h-5 w-5 text-violet-700 dark:text-violet-400" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              Explain Eligibility Without Guesswork
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Instead of opaque “you matched” badges, our matching system breaks down every state, income, category, marks, and special condition rule so students understand why they qualify — or why they do not.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <ShieldAlert className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              Strict Data Ethics &amp; Zero Fake Claims
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every official record links directly to `.gov.in` or official agency websites with a visible verification date. Illustrative templates are labeled clearly, and we never promise guaranteed disbursement.
            </p>
          </div>
        </div>
      </section>

      {/* Data Standards Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D152B]">
        <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
          Our Commitment to Students &amp; Families
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            'No mandatory account creation or login wall to browse or check eligibility.',
            'Zero collection of Aadhaar numbers, bank passbooks, or sensitive credentials.',
            'Bilingual English and Kannada interface supporting regional accessibility.',
            'Direct routing to authentic Karnataka SSP, BCWD, KLWB, NSP, AICTE, and DST portals.',
          ].map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
