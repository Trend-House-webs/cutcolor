import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { LegalModal, LegalDocType } from '../components/LegalPages';
import { CONFIG } from '../config';

interface ContactPageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal: () => void;
}

const FEEDBACK_TOPICS = [
  'Bug Report / Technical Issue',
  'Background Removal Quality / Edge Case',
  'Feature Improvement',
  'General Feedback',
  'Other Inquiry',
] as const;

const FORMSPREE_ENDPOINT =
  import.meta.env?.VITE_FEEDBACK_ENDPOINT?.trim() ||
  'https://formspree.io/f/moedgyqp';

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateHome,
  onTriggerUpload,
  onOpenHelpModal,
}) => {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>('privacy');

  const [topic, setTopic] = useState<string>(FEEDBACK_TOPICS[0]);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [gotcha, setGotcha] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusDetail, setStatusDetail] = useState<string>('');

  const handleOpenLegal = (doc: LegalDocType) => {
    setLegalDoc(doc);
    setLegalModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Hidden spam honeypot check: abort silently if filled
    if (gotcha) {
      return;
    }

    if (!topic.trim() || !message.trim()) {
      setSubmitStatus('error');
      setStatusDetail('Please select a feedback topic and enter your feedback or suggestion before submitting.');
      return;
    }

    const payload: Record<string, string> = {
      topic: topic.trim(),
      message: message.trim(),
      _subject: `[CutColor Feedback] ${topic.trim()}`,
    };
    if (name.trim()) payload.name = name.trim();
    if (email.trim()) payload.email = email.trim();

    setSubmitting(true);
    setSubmitStatus('idle');
    setStatusDetail('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        setSubmitStatus('success');
        setStatusDetail('Thank you! Your feedback has been submitted.');
        setTopic(FEEDBACK_TOPICS[0]);
        setName('');
        setEmail('');
        setMessage('');
        setGotcha('');
      } else {
        const formspreeError =
          data?.errors?.map((err: { message: string }) => err.message).join(', ') ||
          `Server responded with status ${response.status}`;
        setSubmitStatus('error');
        setStatusDetail(
          `We could not submit your feedback (${formspreeError}). Please check your input and try again, or report the issue on GitHub Issues.`
        );
      }
    } catch (err: unknown) {
      const reason = err instanceof Error ? err.message : 'Network error';
      setSubmitStatus('error');
      setStatusDetail(
        `We could not deliver your submission (${reason}). Please try again later or open an issue directly on GitHub.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header
        currentView="contact"
        onNavigateHome={onNavigateHome}
        onTriggerUpload={onTriggerUpload}
        onOpenHelpModal={onOpenHelpModal}
      />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-[#F9FAFB] border-b border-[#E5E7EB] py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[13px] text-[#6B7280] mb-4"
            >
              <a
                href="/"
                onClick={e => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="hover:text-[#4F46E5] transition-colors"
              >
                Home
              </a>
              <span>&gt;</span>
              <span className="text-[#111827] font-medium">Contact &amp; Feedback</span>
            </nav>

            <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
              Product Support &amp; User Input
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
              Contact &amp; Feedback
            </h1>
            <p className="text-[16px] text-[#4B5563] mt-3 leading-relaxed max-w-3xl">
              Have an idea to improve CutColor, noticed a bug, or found an image edge case that didn&apos;t process cleanly? We welcome your thoughts and technical feedback.
            </p>
          </div>
        </section>

        {/* Two-Column Desktop Layout (Form Left, Info Cards Right) */}
        <section className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left / Main Column: Feedback Form */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs">
                <h2 className="text-[20px] font-headline font-bold text-[#111827] mb-1.5">
                  Send Us Your Feedback
                </h2>
                <p className="text-[14px] text-[#6B7280] mb-6">
                  Share bug reports, edge-case observations, or feature ideas to help us improve CutColor.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Visually Hidden Honeypot Field for Spam Prevention */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="_gotcha">Do not fill this field</label>
                    <input
                      id="_gotcha"
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      value={gotcha}
                      onChange={e => setGotcha(e.target.value)}
                    />
                  </div>

                  {/* Feedback Topic * */}
                  <div>
                    <label
                      htmlFor="topic"
                      className="block text-[13px] font-semibold text-[#111827] mb-1.5"
                    >
                      Feedback Topic <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="topic"
                      name="topic"
                      required
                      value={topic}
                      onChange={e => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14px] text-[#111827] bg-white border border-[#E5E7EB] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-all"
                    >
                      {FEEDBACK_TOPICS.map(item => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Your Name (optional) & Your Email Address (optional) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[13px] font-semibold text-[#111827] mb-1.5"
                      >
                        Your Name <span className="text-[#6B7280] font-normal">(optional)</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full px-3.5 py-2.5 text-[14px] text-[#111827] bg-white border border-[#E5E7EB] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13px] font-semibold text-[#111827] mb-1.5"
                      >
                        Your Email Address{' '}
                        <span className="text-[#6B7280] font-normal">(optional — for follow-up only)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-[14px] text-[#111827] bg-white border border-[#E5E7EB] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-all"
                      />
                    </div>
                  </div>

                  {/* Feedback or Suggestion * */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[13px] font-semibold text-[#111827] mb-1.5"
                    >
                      Feedback or Suggestion <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="Describe the issue, image type, browser/device details, or improvement idea..."
                      className="w-full p-3.5 text-[14px] text-[#111827] bg-white border border-[#E5E7EB] rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-all resize-y"
                    />
                    <p className="mt-2 text-[12px] text-[#6B7280] flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-emerald-600">
                        lock
                      </span>
                      <span>
                        Feedback is submitted securely to our feedback system. No account is required.
                      </span>
                    </p>
                  </div>

                  {/* Honest Submission Status Feedback */}
                  {submitStatus === 'success' && (
                    <div
                      role="status"
                      className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[13px] flex items-start gap-2.5"
                    >
                      <span className="material-symbols-outlined text-[18px] text-emerald-600 mt-0.5">
                        check_circle
                      </span>
                      <div>
                        <strong className="font-semibold block">Feedback Received</strong>
                        <span>{statusDetail}</span>
                      </div>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-[13px] space-y-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="material-symbols-outlined text-[18px] text-amber-700 mt-0.5">
                          error
                        </span>
                        <div>
                          <strong className="font-semibold block">Submission Notice</strong>
                          <span>{statusDetail}</span>
                        </div>
                      </div>
                      <div className="pl-6.5 pt-1">
                        <a
                          href="https://github.com/Trend-House-webs/cutcolor/issues"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] hover:underline"
                        >
                          <span>Submit directly on GitHub Issues →</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-6 py-3 bg-[#4F46E5] hover:bg-[#4338CA] active:bg-[#3730A3] disabled:opacity-60 text-white text-[14px] font-semibold rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                    <span>{submitting ? 'Sending...' : 'Submit Feedback'}</span>
                  </button>
                </form>
              </div>

              {/* Right Column / Sidebar: Info & Navigation Cards */}
              <div className="lg:col-span-5 space-y-5">
                {/* Card 1: How Feedback Helps */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB]">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="material-symbols-outlined text-[20px] text-[#4F46E5]">
                      tips_and_updates
                    </span>
                    <h2 className="font-headline font-bold text-[16px] text-[#111827]">
                      How Feedback Helps
                    </h2>
                  </div>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed">
                    We review every suggestion to improve cutout quality, fix edge cases, and prioritize future CutColor improvements.
                  </p>
                </div>

                {/* Card 2: Technical Issues & Bugs */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB]">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="material-symbols-outlined text-[20px] text-[#4F46E5]">
                      bug_report
                    </span>
                    <h2 className="font-headline font-bold text-[16px] text-[#111827]">
                      Technical Issues &amp; Bugs
                    </h2>
                  </div>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed mb-3">
                    When reporting a bug, including your browser version, operating system, image format (JPG, PNG, WebP), and approximate file dimensions helps us resolve it quickly.
                  </p>
                  <a
                    href={CONFIG.GITHUB_ISSUES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#4F46E5] hover:text-[#4338CA] hover:underline"
                  >
                    <span>Open an issue on GitHub →</span>
                  </a>
                </div>

                {/* Card 3: Secure Submission */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB]">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="material-symbols-outlined text-[20px] text-emerald-600">
                      verified_user
                    </span>
                    <h2 className="font-headline font-bold text-[16px] text-[#111827]">
                      Secure Submission
                    </h2>
                  </div>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed">
                    Feedback is submitted securely to our feedback system. No account is required. Please do not share sensitive personal information.
                  </p>
                </div>

                {/* Card 4: Quick Navigation */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-2xs">
                  <h2 className="font-headline font-bold text-[16px] text-[#111827] mb-3">
                    Quick Navigation
                  </h2>
                  <ul className="space-y-2.5 text-[13px] font-medium">
                    <li>
                      <a
                        href="/"
                        onClick={e => {
                          e.preventDefault();
                          onNavigateHome();
                        }}
                        className="text-[#4F46E5] hover:text-[#4338CA] hover:underline flex items-center justify-between py-1"
                      >
                        <span>Use the Background Remover Tool →</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="/how-it-works"
                        className="text-[#4F46E5] hover:text-[#4338CA] hover:underline flex items-center justify-between py-1"
                      >
                        <span>How CutColor Works →</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="/how-to-make-a-background-transparent"
                        className="text-[#4F46E5] hover:text-[#4338CA] hover:underline flex items-center justify-between py-1"
                      >
                        <span>Transparent PNG Guide →</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="/white-background-for-product-photos"
                        className="text-[#4F46E5] hover:text-[#4338CA] hover:underline flex items-center justify-between py-1"
                      >
                        <span>White Product Photo Guide →</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenLegalModal={handleOpenLegal} onNavigateHome={onNavigateHome} />

      <LegalModal
        isOpen={legalModalOpen}
        initialDoc={legalDoc}
        onClose={() => setLegalModalOpen(false)}
      />
    </div>
  );
};
