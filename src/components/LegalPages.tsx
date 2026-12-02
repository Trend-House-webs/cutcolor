import React, { useState } from 'react';
import { CONFIG } from '../config';

export type LegalDocType = 'privacy' | 'terms' | 'api' | 'feedback';

interface LegalModalProps {
  isOpen: boolean;
  initialDoc?: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  initialDoc = 'privacy',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<LegalDocType>(initialDoc);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in duration-200"
    >
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] flex flex-col max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-[#E5E7EB] flex items-center justify-between bg-[#F9FAFB]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#4F46E5] flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
            </div>
            <div>
              <h2
                id="legal-modal-title"
                className="font-headline font-bold text-[18px] text-[#111827]"
              >
                CutColor Documentation &amp; Legal
              </h2>
              <p className="text-[12px] text-[#6B7280]">
                Transparency on local image processing, advertising cookies, terms, and licensing
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E5E7EB] px-4 sm:px-6 bg-white overflow-x-auto gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`py-3 px-3 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'privacy'
                ? 'border-[#4F46E5] text-[#4F46E5] font-semibold'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`py-3 px-3 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'terms'
                ? 'border-[#4F46E5] text-[#4F46E5] font-semibold'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Terms of Use
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('api')}
            className={`py-3 px-3 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'api'
                ? 'border-[#4F46E5] text-[#4F46E5] font-semibold'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Architecture
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('feedback')}
            className={`py-3 px-3 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'feedback'
                ? 'border-[#4F46E5] text-[#4F46E5] font-semibold'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Contact &amp; Feedback
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-5 text-[14px] text-[#4B5563] leading-relaxed">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-emerald-600 shrink-0">
                  security
                </span>
                <div>
                  <strong className="block font-semibold">Local Image Processing</strong>
                  Image segmentation, color replacement, and exports run inside your browser&apos;s WebAssembly sandbox. Your photos are not uploaded to our servers.
                </div>
              </div>

              <div>
                <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                  1. Local Image Processing &amp; Model Assets
                </h3>
                <p>
                  When you select an image in CutColor, it is decoded in your browser&apos;s local memory via standard HTML5 APIs (<code className="font-mono text-[12px]">URL.createObjectURL</code>, <code className="font-mono text-[12px]">HTMLCanvasElement</code>, and WebAssembly). Neural segmentation (<code className="font-mono text-[12px]">isnet_fp16</code> / <code className="font-mono text-[12px]">isnet_quint8</code>) runs on your device. Static neural model weights (~20–40 MB) are downloaded from public CDNs on initial use and cached by your browser. Temporary <code className="font-mono text-[12px]">blob:</code> URLs are revoked when you switch images or close the tab.
                </p>
              </div>

              <div>
                <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                  2. Advertising, Cookies &amp; Third-Party Services
                </h3>
                <p className="mb-2">
                  CutColor loads Google AdSense (<code className="font-mono text-[12px]">pagead2.googlesyndication.com</code>) on public pages to keep the tool free. Google and its partners may use cookies, web beacons, or browser storage to serve and measure personalized or non-personalized ads depending on your region and consent settings.
                </p>
                <p className="text-[13px]">
                  You can review{' '}
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4F46E5] font-medium hover:underline"
                  >
                    Google&apos;s Advertising Privacy Policy
                  </a>{' '}
                  or manage ad personalization in{' '}
                  <a
                    href="https://adssettings.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4F46E5] font-medium hover:underline"
                  >
                    Google Ad Settings
                  </a>
                  .
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                  1. License &amp; Permitted Use
                </h3>
                <p>
                  CutColor is provided free of charge for personal, educational, creative, and commercial use. You retain 100% ownership of any images you process and export.
                </p>
              </div>

              <div>
                <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                  2. Open-Source Component Attribution (AGPLv3)
                </h3>
                <p>
                  Client-side background separation is powered by <code className="font-mono text-[12px]">@imgly/background-removal</code>, licensed under the GNU Affero General Public License v3 (AGPLv3). The CutColor repository is publicly available at{' '}
                  <a
                    href={CONFIG.GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4F46E5] font-medium hover:underline"
                  >
                    {CONFIG.GITHUB_REPO_URL}
                  </a>
                  .
                </p>
              </div>

              <div>
                <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                  3. Disclaimer of Warranties
                </h3>
                <p>
                  CutColor is provided &quot;as is&quot; without warranties of any kind. Cutout edge quality varies based on image lighting, foreground-background contrast, fine stray hair, or translucent surfaces.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-headline font-semibold text-[16px] text-[#111827] mb-1.5">
                  Client-Side Processing Pipeline
                </h3>
                <p>
                  CutColor executes neural segmentation directly inside the browser using ONNX Runtime Web and HTML5 2D Canvas compositing.
                </p>
              </div>

              <div className="bg-[#F9FAFB] p-4 rounded-xl border border-[#E5E7EB] font-mono text-[12px] space-y-1.5 text-[#111827]">
                <div className="text-[#4F46E5] font-semibold">// Pipeline Overview</div>
                <div>1. Input: JPG / PNG / WebP (up to 10 MB)</div>
                <div>2. Inference: 1024x1024 normalized tensor via ONNX WebAssembly (isnet_fp16)</div>
                <div>3. Alpha Mapping: Mask scaled to full resolution preserving untouched RGB pixels</div>
                <div>4. Export: 32-bit Transparent PNG or 24-bit Solid Color JPG</div>
              </div>
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-3">
                <h3 className="font-headline font-semibold text-[16px] text-[#111827]">
                  Submit Feedback or Report an Issue
                </h3>
                <p className="text-[13px] text-[#4B5563] leading-relaxed">
                  Visit our dedicated Contact &amp; Feedback page to report bugs, share edge-case observations, or suggest feature improvements, or open an issue directly on GitHub.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="/contact"
                    className="px-4 py-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-semibold rounded-xl shadow-xs transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[17px]">mail</span>
                    <span>Open Contact &amp; Feedback Page</span>
                  </a>
                  <a
                    href={CONFIG.GITHUB_ISSUES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white border border-[#E5E7EB] hover:border-[#4F46E5] text-[#111827] text-[13px] font-semibold rounded-xl transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Open an Issue on GitHub →</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-[#E5E7EB] bg-[#F9FAFB] flex items-center justify-between">
          <div className="text-[12px] text-[#6B7280] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-emerald-600">verified</span>
            <span>Client-side WebAssembly Engine</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white border border-[#E5E7EB] text-[#111827] text-[13px] font-medium rounded-xl hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
