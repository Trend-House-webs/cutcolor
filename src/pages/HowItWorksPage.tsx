import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { EditorialAttribution } from '../components/EditorialAttribution';
import { LegalModal, LegalDocType } from '../components/LegalPages';
import { SvgIcon } from '../components/SvgIcon';
import {
  CUTOUT_EVALUATION_METHOD,
  TECHNICAL_SPECIFICATIONS,
} from '../config/editorial';

interface HowItWorksPageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal: () => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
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

  const pipelineStages = [
    {
      num: '01',
      title: 'Local File Validation & In-Memory Blob Decoding',
      badge: 'Browser RAM Only',
      description:
        'When you select a file, CutColor verifies the MIME type (image/jpeg, image/png, image/webp), file extension, byte size (up to 10 MB), and natural pixel dimensions using a local object URL (URL.createObjectURL). No photo payload is uploaded to an image-processing server.',
      specs: ['MIME & Header Verification', 'Max 10 MB Input Size', 'Zero Server Photo Upload'],
    },
    {
      num: '02',
      title: '1024×1024 Normalized Tensor Preparation & ONNX Inference',
      badge: 'WebAssembly Execution',
      description:
        'To execute deterministic neural inference across desktop and mobile browsers, CutColor renders a normalized 1024×1024 high-smoothing input frame and passes it to ONNX Runtime Web via @imgly/background-removal (v1.7.0, AGPL-3.0). The primary isnet_fp16 model (with automatic fallback to isnet_quint8 if fp16 session initialization fails) computes the foreground probability mask inside WebAssembly.',
      specs: ['1024×1024 Inference Grid', 'Primary: isnet_fp16 ONNX', 'Fallback: isnet_quint8'],
    },
    {
      num: '03',
      title: 'Full-Resolution Alpha Mask Mapping (Preserving Original RGB)',
      badge: 'Untouched Foreground Pixels',
      description:
        'Rather than exporting the downscaled 1024×1024 inference output, CutColor scales the computed alpha mask back to your photo’s exact natural width and height. Background noise below alpha 8 is clamped to 0, solid core pixels above 248 are clamped to 255, and transition values (8–248) are written directly into the alpha channel of your untouched original RGB pixel array.',
      specs: ['100% Original RGB Preserved', 'Alpha Threshold Clamping (8..248)', 'Full Source Resolution'],
    },
    {
      num: '04',
      title: 'HTML5 2D Canvas Compositing & Memory Revocation',
      badge: 'Real-Time Canvas Layering',
      description:
        'In the editor workspace, solid background colors are drawn onto an HTML5 2D Canvas using source-over compositing strictly behind the transparent cutout. When you switch images or close the tab, temporary blob: URLs are explicitly revoked via URL.revokeObjectURL to free browser memory.',
      specs: ['HTML5 2D Canvas source-over', '32-Bit PNG / 92% Quality JPG', 'Automatic Blob Cleanup'],
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header
        currentView="how-it-works"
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
              <span className="text-[#111827] font-medium">How It Works</span>
            </nav>

            <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
              Technical Browser Pipeline &amp; Privacy Architecture
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
              How CutColor Works: In-Browser Background Removal Pipeline
            </h1>
            <p className="text-[16px] text-[#374151] mt-3 leading-relaxed">
              {TECHNICAL_SPECIFICATIONS.exactPrivacyStatement} Below is the exact client-side pipeline showing how <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">{TECHNICAL_SPECIFICATIONS.libraryName}</code> (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">v{TECHNICAL_SPECIFICATIONS.libraryVersion}</code>, licensed under {TECHNICAL_SPECIFICATIONS.libraryLicense}) and ONNX Runtime WebAssembly isolate your subject while preserving 100% of your original foreground RGB pixels.
            </p>

            <EditorialAttribution routePath="/how-it-works" />
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
            {/* 1. The 4-Stage Technical Pipeline */}
            <div className="space-y-6">
              <div>
                <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                  The 4-Stage Client-Side Image Cutout Pipeline
                </h2>
                <p className="text-[15px] text-[#4B5563] mt-1">
                  Every photo processed in CutColor passes through four deterministic stages inside your browser tab:
                </p>
              </div>

              {pipelineStages.map(stage => (
                <div
                  key={stage.num}
                  className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] shadow-xs flex flex-col md:flex-row gap-6 items-start"
                >
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4F46E5] shrink-0 font-headline font-bold text-[18px]">
                    {stage.num}
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="text-[19px] sm:text-[21px] font-headline font-bold text-[#111827]">
                        {stage.title}
                      </h3>
                      <span className="text-[12px] text-[#4F46E5] font-semibold uppercase tracking-wider">
                        {stage.badge}
                      </span>
                    </div>

                    <p className="text-[14px] sm:text-[15px] text-[#4B5563] leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {stage.specs.map((spec, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 text-[12px] font-medium px-2.5 py-1 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-[#374151]"
                        >
                          <SvgIcon name="memory" size={14} className="text-emerald-600" />
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 2. First-Run Model Download & Browser Caching */}
            <div className="p-6 sm:p-8 bg-white rounded-2xl border border-[#E5E7EB] space-y-4">
              <div className="flex items-center gap-2">
                <SvgIcon name="speed" size={20} className="text-[#4F46E5]" />
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827]">
                  First-Run Model Download &amp; Browser Caching
                </h2>
              </div>
              <p className="text-[14px] sm:text-[15px] text-[#4B5563] leading-relaxed">
                On your first run, the browser downloads <strong>roughly 20–40 MB</strong> of on-device neural model assets (<code className="font-mono text-[12px]">isnet_fp16</code> weights and the ONNX Runtime WebAssembly binary) from a static CDN. Once downloaded, these files are cached locally in browser storage so repeat runs execute without re-downloading the model.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px] text-[#4B5563]">
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827]">20–40 MB Initial Cache</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    First-time processing includes network download time for model weights; subsequent runs load directly from the local browser cache.
                  </p>
                </div>
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827]">Supported Browsers</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Works on modern desktop and mobile browsers supporting WebAssembly and HTML5 2D Canvas (Chrome, Edge, Firefox, Safari on desktop, iOS/iPadOS, and Android).
                  </p>
                </div>
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827]">10 MB / JPG-PNG-WebP Limit</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Accepts single JPG, JPEG, PNG, and WebP images up to 10 MB to prevent mobile browser tab memory exhaustion during canvas compositing.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. What Stays on Your Device vs. What Downloads from the Network */}
            <div className="bg-[#F9FAFB] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] space-y-5">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Data Boundary: Local Device Memory vs. Network Requests
                </h2>
                <p className="text-[14px] text-[#4B5563]">
                  {TECHNICAL_SPECIFICATIONS.exactPrivacyStatement} You can verify this at any time by opening your browser&apos;s Developer Tools (<code className="font-mono text-[12px]">F12 → Network</code>) while processing an image.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-[13px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-2.5">
                  <div className="flex items-center gap-2 font-semibold text-emerald-800 text-[15px]">
                    <SvgIcon name="lock" size={20} className="text-emerald-600" />
                    Stays 100% Inside Your Browser RAM
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#4B5563] leading-relaxed">
                    <li>Your uploaded source image file (<code className="font-mono text-[12px]">File</code> / <code className="font-mono text-[12px]">Blob</code>)</li>
                    <li>Decoded HTML5 Canvas pixel buffers (<code className="font-mono text-[12px]">ImageData</code>)</li>
                    <li>The 1024×1024 normalized inference tensor and resulting alpha mask</li>
                    <li>Your exported 32-bit transparent PNG and 24-bit solid-color JPG files</li>
                  </ul>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-2.5">
                  <div className="flex items-center gap-2 font-semibold text-[#111827] text-[15px]">
                    <SvgIcon name="cloud_download" size={20} className="text-[#4F46E5]" />
                    Fetched Over HTTPS (Website &amp; Model Assets)
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#4B5563] leading-relaxed">
                    <li>Application HTML, CSS, and code-split JavaScript chunks</li>
                    <li>ONNX Runtime WebAssembly binary and <code className="font-mono text-[12px]">isnet_fp16</code> model weights (~20–40 MB on first run, then cached by browser)</li>
                    <li>Deferred Google AdSense scripts on public pages (disclosed in our <a href="/privacy" className="text-[#4F46E5] hover:underline font-medium">Privacy Policy</a>)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4. How We Evaluate Cutout Quality (Test Method) */}
            <div className="space-y-4">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  How We Evaluate Cutout Quality (Test Method)
                </h2>
                <p className="text-[14px] sm:text-[15px] text-[#4B5563] leading-relaxed">
                  We test the <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">isnet_fp16</code> segmentation pipeline across five real-world image categories by inspecting alpha boundaries against contrasting dark (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#0F172A</code>) and pure white (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code>) canvas fills:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
                {CUTOUT_EVALUATION_METHOD.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline font-semibold text-[15px] text-[#111827]">
                        {idx + 1}. {item.category}
                      </h3>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 ${
                          item.outcome === 'Clean Pass'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {item.outcome}
                      </span>
                    </div>
                    <p className="text-[#4B5563]">
                      <strong>Examples:</strong> {item.examples}
                    </p>
                    <p className="text-[#4B5563] leading-relaxed">{item.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Practical Task Guides (Internal Links) */}
            <div className="pt-6 border-t border-[#E5E7EB]">
              <h2 className="text-[18px] font-headline font-bold text-[#111827] mb-1">
                Task-Specific Practical Guides
              </h2>
              <p className="text-[13px] text-[#4B5563] mb-4">
                Explore step-by-step workflows and edge-case advice for your specific task:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href="/how-to-make-a-background-transparent"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    How to Make a Photo Background Transparent
                  </span>
                  <span className="text-[12px] text-[#4B5563] mt-1">
                    Why transparent images need PNG &amp; how to check the alpha channel →
                  </span>
                </a>
                <a
                  href="/white-background-for-product-photos"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    Add a Pure White Background to a Product Photo
                  </span>
                  <span className="text-[12px] text-[#4B5563] mt-1">
                    Four steps to #FFFFFF product backgrounds &amp; edge checks →
                  </span>
                </a>
                <a
                  href="/change-photo-background-color"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    Change a Photo Background to a Solid Color
                  </span>
                  <span className="text-[12px] text-[#4B5563] mt-1">
                    Choose from 17 presets or enter a custom #RRGGBB HEX color →
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[17px] text-[#111827]">
                  Ready to test the in-browser pipeline?
                </h3>
                <p className="text-[13px] text-[#4B5563] mt-0.5">
                  Upload an image on the homepage or try one of our pre-loaded sample photos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined' && window.history) {
                    window.history.pushState({}, '', '/');
                  }
                  onNavigateHome();
                  setTimeout(() => onTriggerUpload(), 100);
                }}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-semibold px-5 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer shrink-0"
              >
                <SvgIcon name="cloud_upload" size={18} />
                <span>Open Tool &amp; Upload</span>
              </button>
            </div>
          </div>
        </section>

        <AdSenseUnit />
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
