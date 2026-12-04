import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialAttribution } from '../components/EditorialAttribution';
import { LegalModal, LegalDocType } from '../components/LegalPages';
import { SvgIcon } from '../components/SvgIcon';
import {
  CREATOR_PROFILE,
  CUTOUT_EVALUATION_METHOD,
  TECHNICAL_SPECIFICATIONS,
} from '../config/editorial';

interface AboutPageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateHome,
  onTriggerUpload,
  onOpenHelpModal,
}) => {
  const [legalModalOpen, setLegalModalOpen] = React.useState(false);
  const [legalDoc, setLegalDoc] = React.useState<LegalDocType>('api');

  const handleOpenLegal = (doc: LegalDocType) => {
    setLegalDoc(doc);
    setLegalModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header
        currentView="about"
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
              <span className="text-[#111827] font-medium">About</span>
            </nav>

            <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
              Architecture, Creator &amp; Transparency
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
              About CutColor
            </h1>
            <p className="text-[16px] text-[#374151] mt-3 leading-relaxed">
              CutColor is an independent web utility built for in-browser image background removal, 32-bit transparent PNG exports, and solid-color background replacement. {TECHNICAL_SPECIFICATIONS.exactPrivacyStatement}
            </p>

            <EditorialAttribution routePath="/about" />
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12 text-[15px] text-[#374151] leading-relaxed">
            {/* 1. About the Creator & Other Independent Projects */}
            <div className="bg-[#F9FAFB] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-2">
                  About the Creator
                </h2>
                <p className="mb-3">
                  CutColor is designed, engineered, and maintained by{' '}
                  <a
                    href={CREATOR_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4F46E5] font-semibold hover:underline"
                  >
                    {CREATOR_PROFILE.name}
                  </a>
                  , a <strong>{CREATOR_PROFILE.role}</strong> focused on fast, client-side web applications using React, TypeScript, Vite, HTML5 Canvas, and WebAssembly.
                </p>
                <p>
                  {CREATOR_PROFILE.bioSummary} Connect directly with {CREATOR_PROFILE.name} on{' '}
                  <a
                    href={CREATOR_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4F46E5] font-medium hover:underline"
                  >
                    LinkedIn
                  </a>
                  .
                </p>
              </div>

              {/* Other Independent Projects */}
              <div className="pt-5 border-t border-[#E5E7EB]">
                <h3 className="text-[16px] font-headline font-semibold text-[#111827] mb-1.5">
                  Other Independent Projects
                </h3>
                <p className="text-[14px] text-[#4B5563] leading-relaxed">
                  Alongside CutColor, Abdullah builds{' '}
                  <a
                    href={CREATOR_PROFILE.companionProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4F46E5] font-medium hover:underline"
                  >
                    {CREATOR_PROFILE.companionProject.name}
                  </a>
                  —a companion browser-based everyday utility platform engineered with the same lightweight, client-side privacy philosophy.
                </p>
              </div>
            </div>

            {/* 2. Why CutColor Exists */}
            <div>
              <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-3">
                Why CutColor Exists
              </h2>
              <p className="mb-3">
                Many online background removers require account registration, restrict full-resolution downloads behind paywalls, stamp watermarks across exported images, or upload user photos to external cloud servers.
              </p>
              <p>
                CutColor takes a transparent, client-side approach: by executing neural network segmentation directly inside your browser tab via WebAssembly and compositing colors on an HTML5 2D Canvas, you can export full-resolution 32-bit transparent PNGs or solid-color JPGs without server queues or watermarks.
              </p>
            </div>

            {/* 3. Verified Library, Model & License Specifications */}
            <div className="bg-[#F9FAFB] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-[#4F46E5] shrink-0">
                  <SvgIcon name="memory" size={22} />
                </div>
                <div>
                  <h2 className="font-headline font-bold text-[19px] sm:text-[21px] text-[#111827]">
                    Client-Side Library, Segmentation Model &amp; License
                  </h2>
                  <p className="text-[13px] text-[#4B5563]">
                    Exact open-source components and runtime configuration used in the CutColor codebase
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                  <div className="font-semibold text-[#111827]">Segmentation Library &amp; License</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Powered by <code className="font-mono text-[12px] text-[#4F46E5]">{TECHNICAL_SPECIFICATIONS.libraryName}</code> (<code className="font-mono text-[12px]">v{TECHNICAL_SPECIFICATIONS.libraryVersion}</code>), an open-source client-side library licensed under the <strong>{TECHNICAL_SPECIFICATIONS.libraryLicense}</strong>.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                  <div className="font-semibold text-[#111827]">ONNX Models &amp; WebAssembly Runtime</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Executes the 16-bit floating-point <code className="font-mono text-[12px] text-[#059669]">{TECHNICAL_SPECIFICATIONS.primaryModel}</code> neural segmentation model (with automatic fallback to 8-bit quantized <code className="font-mono text-[12px] text-[#059669]">{TECHNICAL_SPECIFICATIONS.fallbackModel}</code>) inside <strong>{TECHNICAL_SPECIFICATIONS.runtimeEngine}</strong>.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                  <div className="font-semibold text-[#111827]">Full-Resolution RGB Preservation</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Inference runs on a {TECHNICAL_SPECIFICATIONS.inferenceGrid}. Background noise below alpha 8 is clamped to 0, solid core pixels above 248 are clamped to 255, and anti-aliased edge pixels (8–248) are preserved.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                  <div className="font-semibold text-[#111827]">Public Source Repository &amp; Issue Tracker</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    For code transparency and bug reports, the project source code and issue tracker are hosted at{' '}
                    <a
                      href={CREATOR_PROFILE.projectRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4F46E5] font-medium hover:underline"
                    >
                      github.com/Trend-House-webs/cutcolor
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* 4. First-Run Model Download & Browser Caching */}
            <div className="p-6 sm:p-8 bg-white rounded-2xl border border-[#E5E7EB] space-y-4">
              <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827]">
                First-Run Model Download &amp; Browser Caching
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#4B5563] leading-relaxed">
                Because CutColor performs segmentation on your device rather than on a remote server, the first image you process requires your browser to download <strong>roughly 20–40 MB</strong> of on-device neural model assets and WebAssembly binaries from a static CDN. Those model files are cached locally by your browser so repeat runs start much faster without re-downloading the weights.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[14px] text-[#4B5563]">
                <li>
                  <strong>File Size &amp; Format Limits:</strong> Supports single-image uploads in <strong>JPG, JPEG, PNG, and WebP</strong> formats up to <strong>10 MB</strong> per file to keep browser memory usage stable on mobile and desktop devices.
                </li>
                <li>
                  <strong>Supported Browsers:</strong> {TECHNICAL_SPECIFICATIONS.supportedBrowsers}
                </li>
                <li>
                  <strong>Hardware Scaling:</strong> Processing time depends on your device&apos;s CPU SIMD capabilities and available RAM.
                </li>
              </ul>
            </div>

            {/* 5. How We Evaluate Cutout Quality (Test Method) */}
            <div className="space-y-4">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  How We Evaluate Cutout Quality (Test Method)
                </h2>
                <p className="text-[14px] sm:text-[15px] text-[#4B5563] leading-relaxed">
                  Instead of making unverifiable percentage claims, we evaluate CutColor&apos;s <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">isnet_fp16</code> pipeline across five real-world test image categories by inspecting exported cutouts over contrasting dark (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#0F172A</code>) and pure white (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code>) canvas layers:
                </p>
              </div>

              <div className="space-y-3 text-[13px]">
                {CUTOUT_EVALUATION_METHOD.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="font-headline font-semibold text-[15px] text-[#111827]">
                        {idx + 1}. {item.category}
                      </h3>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md self-start sm:self-auto ${
                          item.outcome === 'Clean Pass'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {item.outcome}
                      </span>
                    </div>
                    <p className="text-[#4B5563]">
                      <strong>Test Subjects:</strong> {item.examples}
                    </p>
                    <p className="text-[#4B5563] leading-relaxed">
                      <strong>Evaluation Result:</strong> {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Architecture & Privacy Questions */}
            <div className="pt-8 border-t border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Architecture &amp; Privacy Questions
                </h2>
                <p className="text-[14px] text-[#4B5563]">
                  Verified answers about how CutColor runs in your browser and how data is handled.
                </p>
              </div>

              <div className="space-y-4 text-[14px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Does CutColor upload my photo to an image-processing server?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    {TECHNICAL_SPECIFICATIONS.exactPrivacyStatement} Your image data remains in local browser memory during your active editing session.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    What network requests leave my browser when I use CutColor?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    Your browser downloads static website assets (HTML, CSS, JS), open-source neural model files (~20–40 MB on first run, cached locally thereafter), and deferred Google AdSense scripts on public pages as disclosed in our{' '}
                    <a href="/privacy" className="text-[#4F46E5] hover:underline font-medium">
                      Privacy Policy
                    </a>
                    .
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Does CutColor require an account or charge for full-resolution exports?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    No. CutColor requires no account registration, login credentials, or subscription. All features—including 32-bit transparent PNG and solid-color JPG exports at full original pixel dimensions—are free with zero watermarks.
                  </p>
                </div>
              </div>
            </div>

            {/* Related Links */}
            <div className="pt-8 border-t border-[#E5E7EB]">
              <h2 className="text-[17px] font-headline font-semibold text-[#111827] mb-3">
                Explore CutColor Documentation &amp; Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <a
                  href="/how-it-works"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">How It Works</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">In-browser technical pipeline</span>
                </a>
                <a
                  href="/how-to-make-a-background-transparent"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Transparent PNG Guide</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">32-bit RGBA alpha channel</span>
                </a>
                <a
                  href="/white-background-for-product-photos"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">White Product Photos</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">Pure #FFFFFF product workflow</span>
                </a>
                <a
                  href="/contact"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Contact &amp; Feedback</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">Bug reports &amp; suggestions</span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[17px] text-[#111827]">
                  Experience CutColor in action
                </h3>
                <p className="text-[13px] text-[#4B5563] mt-0.5">
                  Isolate portrait subjects or product shots directly in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onTriggerUpload}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-semibold px-5 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer shrink-0"
              >
                <SvgIcon name="cloud_upload" size={18} />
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
