import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { LegalModal, LegalDocType } from '../components/LegalPages';
import { CONFIG } from '../config';

interface PrivacyPageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({
  onNavigateHome,
  onTriggerUpload,
  onOpenHelpModal,
}) => {
  const [legalModalOpen, setLegalModalOpen] = React.useState(false);
  const [legalDoc, setLegalDoc] = React.useState<LegalDocType>('privacy');

  const handleOpenLegal = (doc: LegalDocType) => {
    setLegalDoc(doc);
    setLegalModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header
        currentView="privacy"
        onNavigateHome={onNavigateHome}
        onTriggerUpload={onTriggerUpload}
        onOpenHelpModal={onOpenHelpModal}
      />

      <main className="flex-1">
        {/* Page Hero */}
        <section className="bg-[#F9FAFB] border-b border-[#E5E7EB] py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#6B7280] mb-4">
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
              <span>/</span>
              <span className="text-[#111827] font-medium">Privacy Policy</span>
            </nav>

            <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
              Data Handling &amp; Third-Party Disclosures
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
              CutColor Privacy Policy
            </h1>
            <p className="text-[16px] text-[#4B5563] mt-3 leading-relaxed">
              This policy explains how CutColor processes your images locally in browser memory and how third-party services such as Google AdSense and our optional feedback form handle data.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Client-Side Image Processing
              </span>
              <span>•</span>
              <span>Last Updated: December 2026</span>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-10 text-[15px] text-[#374151] leading-relaxed">
            {/* Core Architecture Summary */}
            <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-emerald-950 flex items-start gap-4">
              <span className="material-symbols-outlined text-[26px] text-emerald-600 shrink-0 mt-0.5">
                verified_user
              </span>
              <div>
                <h2 className="font-headline font-bold text-[17px] text-emerald-950 mb-1">
                  Summary: Photos Stay Local; Ads May Use Cookies
                </h2>
                <p className="text-[14px] text-emerald-900 leading-relaxed">
                  Your uploaded images are decoded, segmented, and composited entirely inside your browser&apos;s local memory using WebAssembly and HTML5 Canvas—never uploaded to our servers. Separately, to keep the tool free, CutColor loads Google AdSense on public pages, which may use cookies or web beacons to serve and measure advertisements.
                </p>
              </div>
            </div>

            {/* PART 1: Local Image Processing */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E7EB] shadow-2xs space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4F46E5] font-headline font-bold text-[15px]">
                  1
                </span>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827]">
                  Local Image Processing &amp; Browser Memory Lifecycle
                </h2>
              </div>

              <p>
                CutColor&apos;s background removal and solid-color replacement tool executes client-side inside your web browser. When you select or drag and drop an image file (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">JPG</code>, <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">PNG</code>, or <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">WebP</code> up to 10 MB):
              </p>

              <ul className="list-disc pl-5 space-y-2.5 text-[#4B5563]">
                <li>
                  <strong>In-Memory Decoding:</strong> Your file is read directly into volatile browser RAM via standard browser APIs (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">URL.createObjectURL</code> and <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">HTMLCanvasElement</code>). No user images are uploaded to a backend server or cloud storage bucket.
                </li>
                <li>
                  <strong>Client-Side Neural Inference:</strong> Subject segmentation is performed on your device using ONNX Runtime Web and the open-source <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">@imgly/background-removal</code> engine (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">isnet_fp16</code> with <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">isnet_quint8</code> fallback).
                </li>
                <li>
                  <strong>Static Model Weight Downloads:</strong> On your first processing run, your browser downloads static WebAssembly binaries and neural model weights (~20–40 MB) from public asset CDNs (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">https://staticimgly.com</code> or <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">/imgly-data/*</code>). These requests only fetch static model binaries and never transmit your photos.
                </li>
                <li>
                  <strong>Automatic Memory Cleanup:</strong> Temporary <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">blob:</code> URLs exist only inside your active browser tab and are revoked via <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">URL.revokeObjectURL</code> when you switch images or close the tab.
                </li>
              </ul>
            </div>

            {/* PART 2: Advertising, Cookies & Third-Party Services */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E7EB] shadow-2xs space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4F46E5] font-headline font-bold text-[15px]">
                  2
                </span>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827]">
                  Advertising, Cookies &amp; Third-Party Services
                </h2>
              </div>

              <p>
                While CutColor does not require user accounts and never uploads your photos, third-party services loaded on our website may use cookies, web beacons, or local browser storage:
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
                  <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                    Google AdSense
                  </h3>
                  <p className="text-[14px] text-[#4B5563] leading-relaxed mb-2.5">
                    CutColor uses Google AdSense (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[12px] font-mono">pagead2.googlesyndication.com</code>, publisher ID <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[12px] font-mono">ca-pub-6848191601714172</code>) to display advertisements on public pages. Google and its advertising partners may use cookies, web beacons, or similar browser storage technologies to serve and measure personalized or non-personalized ads based on your prior visits to this or other websites, depending on your region and consent settings.
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[13px] text-[#4B5563]">
                    <li>
                      Learn how Google uses information from sites or apps that use its services:{' '}
                      <a
                        href="https://policies.google.com/technologies/ads"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#4F46E5] font-medium hover:underline"
                      >
                        Google Privacy &amp; Terms — Advertising
                      </a>
                    </li>
                    <li>
                      Manage or opt out of personalized advertising in your browser:{' '}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#4F46E5] font-medium hover:underline"
                      >
                        Google Ad Settings (adssettings.google.com)
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
                  <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                    Contact &amp; Feedback Submissions
                  </h3>
                  <p className="text-[14px] text-[#4B5563] leading-relaxed">
                    If you choose to submit a bug report or suggestion on our{' '}
                    <a href="/contact" className="text-[#4F46E5] font-medium hover:underline">
                      Contact &amp; Feedback
                    </a>{' '}
                    page or open an issue on our public{' '}
                    <a
                      href={CONFIG.GITHUB_ISSUES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4F46E5] font-medium hover:underline"
                    >
                      GitHub repository
                    </a>
                    , the topic, message, and any optional name or email address you provide are transmitted strictly to process and respond to your feedback. Please do not include sensitive personal information in feedback submissions.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
                  <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                    Static Hosting &amp; Font Delivery
                  </h3>
                  <p className="text-[14px] text-[#4B5563] leading-relaxed">
                    CutColor is hosted on Vercel (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[12px] font-mono">https://cutcolor.vercel.app</code>) over HTTPS and loads web fonts from Google Fonts (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[12px] font-mono">fonts.googleapis.com</code>). Standard HTTP request headers (such as IP address and user-agent string) are processed by edge infrastructure to deliver static files and maintain security.
                  </p>
                </div>
              </div>
            </div>

            {/* Related Internal Links */}
            <div className="pt-8 border-t border-[#E5E7EB]">
              <h2 className="text-[17px] font-headline font-semibold text-[#111827] mb-3">
                Related Documentation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href="/terms"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Terms of Use</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">Acceptable use &amp; licensing</span>
                </a>
                <a
                  href="/how-it-works"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">How It Works</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">In-browser processing pipeline</span>
                </a>
                <a
                  href="/contact"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Contact &amp; Feedback</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">Report issues or suggestions</span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[17px] text-[#111827]">
                  Ready to remove an image background?
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-0.5">
                  Try CutColor with your own photos or sample images directly in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onTriggerUpload}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-semibold px-5 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
                <span>Upload Image Now</span>
              </button>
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
