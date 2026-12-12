import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { motion } from 'motion/react';
import { RoutePath } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { ScholarshipCard } from '../components/ScholarshipCard';
import { SCHOLARSHIPS } from '../data/scholarships';
import { useApp } from '../context/AppContext';
import { getCopy } from '../i18n/translations';

interface HomePageProps {
  navigate: (to: RoutePath) => void;
}

function AnimatedStatNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }
    let start = 0;
    const duration = 600;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      start = Math.round(eased * target);
      setValue(start);
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <span className="font-mono text-3xl font-bold tracking-tight text-slate-950 tabular-nums dark:text-white sm:text-4xl">
      {value}
      {suffix}
    </span>
  );
}

const FAQS = [
  {
    q: 'Does checking eligibility on MyScholarship guarantee I will receive a scholarship?',
    a: 'No. MyScholarship is an independent discovery and guidance portal. We match your inputs against published scheme criteria to help you identify relevant opportunities, but final verification, merit selection, and fund disbursement depend solely on the concerned government department or scholarship trust.',
  },
  {
    q: 'What is the difference between Karnataka SSP and Central NSP?',
    a: 'Karnataka SSP (State Scholarship Portal — ssp.postmatric.karnataka.gov.in and ssp.karnataka.gov.in) handles Karnataka state-level scholarships such as SC/ST Post-Matric, Vidyasiri, BCWD, Minority DOM, and Raitha Vidya Nidhi. NSP (scholarships.gov.in) handles central schemes such as CSSS, AICTE Pragati, Saksham, NMMSS, and PMSS across India.',
  },
  {
    q: 'Why do Karnataka SSP schemes ask for an RD Number and NPCI Aadhaar seeding?',
    a: 'An RD number is the 15-digit digital reference number on Karnataka Caste and Income Certificates issued by Nadakacheri / Atalji Janasnehi Kendra, enabling instant verification on SSP. NPCI Aadhaar seeding ensures your bank account is mapped to receive Direct Benefit Transfer (DBT) payments.',
  },
  {
    q: 'Do I need to create an account or submit Aadhaar details on MyScholarship?',
    a: 'Never. Visitors can browse all scholarships, run multi-step eligibility checks, save favourites, and build checklists without registering. We never ask for your Aadhaar number, bank account details, or passwords.',
  },
  {
    q: 'Can students outside Karnataka use MyScholarship?',
    a: 'Yes. While our initial regional depth focuses on all 31 districts of Karnataka, our eligibility engine and Explore catalog include All-India Central Government schemes (NSP, AICTE, DST INSPIRE) and a pan-India state-filtering architecture.',
  },
];

const ILLUSTRATIVE_STORIES = [
  {
    name: 'Kavya R. Gowda',
    location: 'Mandya District, Karnataka',
    course: '1st Year B.E. (Computer Science)',
    before:
      'Unsure whether she qualified for both Vidyasiri accommodation aid and AICTE Pragati after 2nd PUC.',
    outcome:
      'Used rule-by-rule eligibility matching to verify income ceilings, organize her RD Caste/Income certificate and KEA allotment letter, and prepare for official NSP & SSP submission.',
  },
  {
    name: 'Shivaraj Patil',
    location: 'Kalaburagi District, Karnataka',
    course: '2nd Year B.Sc. (Agriculture)',
    before:
      'Missed last year’s document verification window due to confusion between parent FRUITS ID and college SATS ID.',
    outcome:
      'Followed the structured Raitha Vidya Nidhi checklist, linked his father’s FRUITS Farmer ID early, and tracked institutional verification milestones.',
  },
  {
    name: 'Ananya Kamath',
    location: 'Dakshina Kannada, Karnataka',
    course: '1st Year B.Sc. (Physics & Mathematics)',
    before:
      'Assumed national merit scholarships had strict low-income caps and overlooked central science fellowships.',
    outcome:
      'Discovered DST INSPIRE-SHE (no income cap) and Central Sector Scheme (CSSS) eligibility side-by-side in the comparison workspace.',
  },
];

export function HomePage({ navigate }: HomePageProps) {
  const { language } = useApp();
  const copy = getCopy(language);
  const [popularTab, setPopularTab] = useState<'all' | 'karnataka-govt' | 'central-govt'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredScholarships = SCHOLARSHIPS.filter((s) => s.featured).slice(0, 3);
  const popularScholarships = SCHOLARSHIPS.filter((s) => {
    if (!s.popularScheme) return false;
    if (popularTab === 'all') return true;
    return s.providerType === popularTab;
  }).slice(0, 6);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#060B19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-blue-50/80 via-violet-50/30 to-transparent dark:from-blue-950/30 dark:via-violet-950/15 dark:to-transparent"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
                {copy.hero.kicker}
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] dark:text-white"
              >
                {copy.hero.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {copy.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'eligibility' })}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-blue-600 hover:to-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'explore' })}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <span>{copy.hero.secondaryCta}</span>
                </button>
              </div>

              <p className="mt-6 text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.hero.trustNote}
              </p>
            </motion.div>

            {/* Hero Media */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <ResilientImage
                  src="/src/assets/images/hero_karnataka_students_1796753106683.jpg"
                  alt="Indian university students collaborating with laptops and textbooks in a sunlit Bengaluru campus library"
                  fallbackTitle="Karnataka & Pan-India Scholarship Discovery"
                  className="h-full w-full object-cover lg:h-full"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-6">
                  <p className="text-xs font-semibold text-blue-200">
                    Karnataka Focus · All-India Architecture
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    SSP Post-Matric, Vidyasiri, Raitha Vidya Nidhi, NSP CSSS, AICTE Pragati &amp; DST INSPIRE
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Statistics Strip (Directly Below Hero Split) */}
          <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {copy.stats.demoCaption}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Last dataset review: December 2026
              </span>
            </div>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              <div>
                <AnimatedStatNumber target={SCHOLARSHIPS.length} />
                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {copy.stats.schemesLabel}
                </p>
              </div>
              <div>
                <AnimatedStatNumber target={31} />
                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {copy.stats.districtsLabel}
                </p>
              </div>
              <div>
                <AnimatedStatNumber target={6} suffix="+" />
                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {copy.stats.categoriesLabel}
                </p>
              </div>
              <div>
                <AnimatedStatNumber target={0} />
                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {copy.stats.accessLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED SCHOLARSHIPS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              {copy.sections.featuredTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {copy.sections.featuredSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'explore' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap"
          >
            <span>Browse all {SCHOLARSHIPS.length} records</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredScholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              onSelect={(id) => navigate({ page: 'scholarship', id })}
            />
          ))}
        </div>
      </section>

      {/* 3. POPULAR GOVERNMENT SCHEMES */}
      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1224]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {copy.sections.popularTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {copy.sections.popularSubtitle}
              </p>

              {/* Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Filter popular government schemes"
                className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
              >
                {[
                  { id: 'all', label: 'All Official Portals' },
                  { id: 'karnataka-govt', label: 'Karnataka SSP' },
                  { id: 'central-govt', label: 'Central NSP & AICTE' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={popularTab === tab.id}
                    onClick={() =>
                      setPopularTab(tab.id as 'all' | 'karnataka-govt' | 'central-govt')
                    }
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      popularTab === tab.id
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-blue-600 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <ResilientImage
                    src="/src/assets/images/scheme_karnataka_portal_1796753105530.jpg"
                    alt="Vidhana Soudha in Bengaluru illuminated at twilight"
                    fallbackTitle="Karnataka State Scholarship Portal Directory"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between bg-slate-50 px-4 py-3 text-xs dark:bg-[#0D152B]">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Official Karnataka SSP Gateway
                  </span>
                  <a
                    href="https://ssp.postmatric.karnataka.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    <span>Visit SSP</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularScholarships.map((scholarship) => (
              <ScholarshipCard
                key={scholarship.id}
                scholarship={scholarship}
                onSelect={(id) => navigate({ page: 'scholarship', id })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {copy.sections.howItWorksTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {copy.sections.howItWorksSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: '01.',
              title: 'Enter Academic & Family Profile',
              desc: 'Select your state, Karnataka district, education level, course, marks percentage, category, and annual family income — without creating an account.',
            },
            {
              num: '02.',
              title: 'Inspect Transparent Match Rules',
              desc: 'Our deterministic matching engine compares your profile against published cutoffs and clearly shows which criteria pass or fail for every scheme.',
            },
            {
              num: '03.',
              title: 'Prepare Documents & Apply Officially',
              desc: 'Check off RD certificates, SATS ID, and NPCI bank seeding requirements, track submission stages, and apply directly on SSP or NSP.',
            },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]"
            >
              <p className="font-mono text-sm font-semibold text-blue-700 dark:text-blue-400">
                {step.num}
              </p>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY CHOOSE MYSCHOLARSHIP (Asymmetric Bento) */}
      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1224]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              {copy.sections.whyChooseTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {copy.sections.whyChooseSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Wide Marquee Card */}
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50 lg:col-span-7 dark:border-slate-800 dark:bg-[#0D152B]">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Authentic Sources &amp; Transparent Labels</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
                  Direct Links to Official Portals — Zero Invented Claims
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Every authentic scheme displays its last verification date, department name, and official URL. Any illustrative demo template is explicitly marked as a Sample Record so students are never misled.
                </p>
              </div>
              <div className="h-52 w-full overflow-hidden border-t border-slate-200 dark:border-slate-800">
                <ResilientImage
                  src="/src/assets/images/guide_documents_desk_1796753106003.jpg"
                  alt="Organized student desk with scholarship application folder, notebook checklist, and laptop"
                  fallbackTitle="Document Preparation & Checklist Workspace"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Secondary Stacked Bento Column */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex-1 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0D152B]">
                <div className="flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-violet-400">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Bilingual &amp; District-Aware</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950 dark:text-white">
                  English &amp; ಕನ್ನಡ Support Across 31 Karnataka Districts
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Switch seamlessly between English and Kannada while exploring Vidyasiri, Raitha Vidya Nidhi, and Central NSP opportunities.
                </p>
              </div>

              <div className="flex-1 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0D152B]">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Built-in Student Workspace</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950 dark:text-white">
                  Compare Schemes, Track Documents &amp; Export Reminders
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Compare up to 3 schemes side-by-side, check off RD certificates and SATS IDs, and download calendar reminders (.ics) privately in your browser.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STUDENT SUCCESS STORIES (Clearly Marked as Illustrative) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
            Illustrative Examples Only · Representative Student Workflows
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {copy.sections.storiesTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {copy.sections.storiesSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ILLUSTRATIVE_STORIES.map((story) => (
            <article
              key={story.name}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Illustrative Example · {story.location}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-slate-950 dark:text-white">
                  {story.name}
                </h3>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  {story.course}
                </p>
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <p>
                    <strong className="font-semibold text-slate-800 dark:text-slate-200">
                      Challenge:
                    </strong>{' '}
                    {story.before}
                  </p>
                  <p>
                    <strong className="font-semibold text-slate-800 dark:text-slate-200">
                      Action:
                    </strong>{' '}
                    {story.outcome}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. FAQS */}
      <section className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1224]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              {copy.sections.faqTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {copy.sections.faqSubtitle}
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/50 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0D152B]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="p-5 sm:p-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left font-display text-base font-semibold text-slate-950 dark:text-white"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-700 to-violet-700 p-8 text-white sm:flex-row dark:border-blue-800">
            <div>
              <h3 className="font-display text-xl font-bold">
                Ready to check which schemes match your profile?
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Takes under 60 seconds with transparent rule-by-rule explanations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'eligibility' })}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-blue-50 whitespace-nowrap shrink-0"
            >
              <span>{copy.nav.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
