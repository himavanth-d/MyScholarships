import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Send } from 'lucide-react';
import { RoutePath } from '../components/Navbar';
import { useApp } from '../context/AppContext';

interface ContactPageProps {
  navigate: (to: RoutePath) => void;
}

const TOPICS = [
  'Suggest an Official Scholarship',
  'Report Outdated Portal Link or Criteria',
  'Kannada Translation Improvement',
  'General Student Feedback',
];

export function ContactPage({ navigate }: ContactPageProps) {
  const { feedbackHistory, addFeedbackSubmission } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (location.trim().length < 2) {
      next.location = 'Please enter your district or state.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please enter at least 15 characters describing your feedback or suggestion.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedNotice(false);
    if (!validate()) return;

    addFeedbackSubmission({
      name: name.trim(),
      email: email.trim(),
      location: location.trim(),
      topic,
      message: message.trim(),
    });

    setName('');
    setEmail('');
    setLocation('');
    setMessage('');
    setErrors({});
    setSubmittedNotice(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
          Student Feedback &amp; Directory Corrections
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Contact &amp; Feedback
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Help keep MyScholarship accurate. Report updated government circulars, suggest verified regional scholarships, or share usability feedback.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0D152B]"
        >
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Send Feedback or Correction
          </h2>

          {/* Honest Persistence Disclosure */}
          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              This public web interface validates all fields and saves your submission log locally in your browser. Remote backend database storage is not connected in this deployment.
            </p>
          </div>

          {submittedNotice && (
            <div
              role="status"
              className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Feedback validated and recorded in your local submission log below. Thank you for helping improve scholarship discovery.
              </span>
            </div>
          )}

          <div className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                {errors.email && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-location"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  District &amp; State *
                </label>
                <input
                  id="contact-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Dharwad, Karnataka"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                {errors.location && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.location}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Message / Official Source Link *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details, official .gov.in circular URL, or feedback..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              {errors.message && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-violet-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-blue-600 hover:to-violet-600"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Feedback</span>
            </button>
          </div>
        </form>

        {/* Right Sidebar: Important Guidance + Local Submission Log */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              Need Official Application Status Help?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              MyScholarship cannot check individual SSP/NSP disbursement status or modify submitted applications. For payment or verification issues, please contact the official helpline on Karnataka SSP or National Scholarship Portal directly.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => navigate({ page: 'disclaimer' })}
                className="text-blue-700 hover:underline dark:text-blue-400"
              >
                Read Official Disclaimer
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'privacy' })}
                className="text-blue-700 hover:underline dark:text-blue-400"
              >
                Read Privacy Policy
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D152B]">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              Recent Local Submissions ({feedbackHistory.length})
            </h3>
            {feedbackHistory.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {feedbackHistory.slice(0, 5).map((item) => (
                  <li
                    key={item.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.topic}
                    </p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{item.message}</p>
                    <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.name} · {item.location} · {item.submittedAt}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                No feedback submitted in this browser session yet.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
