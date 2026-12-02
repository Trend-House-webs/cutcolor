import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { LegalModal, LegalDocType } from '../components/LegalPages';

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
        'When you select a file, CutColor verifies the MIME type (image/jpeg, image/png, image/webp), file extension, byte size (up to 10 MB), and natural pixel dimensions using a local object URL (URL.createObjectURL). No file payload is sent over the network.',
      specs: ['MIME & Header Verification', 'Max 10 MB Input Size', 'Zero Server Upload'],
    },
    {
      num: '02',
      title: '1024×1024 Normalized Tensor Preparation & ONNX Inference',
      badge: 'WebAssembly Execution',
      description:
        'To execute deterministic neural inference across desktop and mobile devices, CutColor renders a normalized 1024×1024 high-smoothing input frame and passes it to ONNX Runtime Web via @imgly/background-removal. The primary isnet_fp16 model (with automatic fallback to isnet_quint8 if fp16 session initialization fails) computes the foreground probability mask inside WebAssembly.',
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
      specs: ['HTML5 2D Canvas source-over', '32-Bit PNG / 95% Quality JPG', 'Automatic Blob Cleanup'],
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
            <p className="text-[16px] text-[#4B5563] mt-3 leading-relaxed">
              An under-the-hood look at how CutColor operates as a browser based background remover and private background remover with no upload—executing client-side image cutout inference locally via WebAssembly while preserving untouched original RGB pixels.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#4F46E5] bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                ONNX Runtime WebAssembly
              </span>
              <span>•</span>
              <span>isnet_fp16 &amp; HTML5 2D Canvas Architecture</span>
            </div>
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
                  Every photo processed in CutColor passes through four deterministic stages inside your browser tab without uploading files to an external processing server:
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
                          <span className="material-symbols-outlined text-[14px] text-emerald-600">
                            memory
                          </span>
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 2. What Stays on Your Device vs. What Downloads from the Network */}
            <div className="bg-[#F9FAFB] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] space-y-5">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Data Boundary: Local Device Memory vs. Network Requests
                </h2>
                <p className="text-[14px] text-[#6B7280]">
                  You can verify CutColor&apos;s network behavior at any time by opening your browser&apos;s Developer Tools (<code className="font-mono text-[12px]">F12 → Network</code>) while processing an image.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-[13px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-2.5">
                  <div className="flex items-center gap-2 font-semibold text-emerald-800 text-[15px]">
                    <span className="material-symbols-outlined text-emerald-600 text-[20px]">
                      lock
                    </span>
                    Stays 100% Inside Your Browser RAM
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#4B5563] leading-relaxed">
                    <li>Your uploaded source image file (<code className="font-mono text-[12px]">File</code> / <code className="font-mono text-[12px]">Blob</code>)</li>
                    <li>Decoded HTML5 Canvas pixel buffers (<code className="font-mono text-[12px]">ImageData</code>)</li>
                    <li>The 1024×1024 normalized inference tensor and resulting alpha mask</li>
                    <li>Your exported transparent PNG and solid-color JPG files</li>
                  </ul>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-2.5">
                  <div className="flex items-center gap-2 font-semibold text-[#111827] text-[15px]">
                    <span className="material-symbols-outlined text-[#4F46E5] text-[20px]">
                      cloud_download
                    </span>
                    Fetched Over HTTPS (Static Assets Only)
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#4B5563] leading-relaxed">
                    <li>Application HTML, CSS, and code-split JavaScript chunks</li>
                    <li>ONNX Runtime WebAssembly binary and <code className="font-mono text-[12px]">isnet_fp16</code> model weights (~20–40 MB on first run, then cached by browser)</li>
                    <li>Google Fonts and Google AdSense scripts on public pages (disclosed in our <a href="/privacy" className="text-[#4F46E5] hover:underline font-medium">Privacy Policy</a>)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 3. Hardware Requirements & Performance Characteristics */}
            <div className="p-6 sm:p-8 bg-white rounded-2xl border border-[#E5E7EB] space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-[#4F46E5]">speed</span>
                <h2 className="text-[20px] font-headline font-bold text-[#111827]">
                  Hardware Requirements &amp; Architectural Trade-Offs
                </h2>
              </div>
              <p className="text-[14px] text-[#4B5563] leading-relaxed">
                Running neural network segmentation client-side eliminates server queues and photo privacy risks, but introduces specific hardware trade-offs compared to cloud GPU clusters:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] text-[#4B5563]">
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827]">First-Run Model Download (~20–40 MB)</div>
                  <p className="text-[#6B7280] leading-relaxed">
                    The initial image you process takes longer because your browser downloads the <code className="font-mono text-[12px]">isnet_fp16</code> weights from the static CDN. Once cached in browser storage, subsequent images skip the download step.
                  </p>
                </div>
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827]">CPU &amp; Memory Bounds</div>
                  <p className="text-[#6B7280] leading-relaxed">
                    Inference speed scales with your device&apos;s CPU SIMD support and available RAM. To prevent mobile browser tab crashes, uploads are capped at 10 MB per single image.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. Practical Task Guides (Internal Links without Content Duplication) */}
            <div className="pt-6 border-t border-[#E5E7EB]">
              <h2 className="text-[18px] font-headline font-bold text-[#111827] mb-1">
                Task-Specific Practical Guides
              </h2>
              <p className="text-[13px] text-[#6B7280] mb-4">
                Looking for format and workflow advice for a specific type of image? Read our dedicated guides:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href="/how-to-make-a-background-transparent"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Transparent PNG Guide</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">32-bit RGBA alpha verification &amp; PNG vs JPG</span>
                </a>
                <a
                  href="/white-background-for-product-photos"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">White Background for Products</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">Single-item #FFFFFF lighting &amp; scope</span>
                </a>
                <a
                  href="/change-photo-background-color"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Change Background Color</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">17 solid presets &amp; custom #RRGGBB codes</span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[17px] text-[#111827]">
                  Ready to test the in-browser pipeline?
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-0.5">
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
                <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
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
