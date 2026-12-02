import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { LegalModal, LegalDocType } from '../components/LegalPages';

interface WhiteBackgroundGuidePageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal: () => void;
}

export const WhiteBackgroundGuidePage: React.FC<WhiteBackgroundGuidePageProps> = ({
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
        currentView="white-background-guide"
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
              <a href="/how-it-works" className="hover:text-[#4F46E5] transition-colors">
                How It Works
              </a>
              <span>/</span>
              <span className="text-[#111827] font-medium">White Background for Product Photos</span>
            </nav>

            <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
              Single-Item Product &amp; White Backdrop Guide
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
              Add a White Background to Product Photos Online (#FFFFFF White BG Maker)
            </h1>
            <p className="text-[16px] text-[#4B5563] mt-3 leading-relaxed max-w-3xl">
              Learn how to use a browser-based product bg remover and white bg maker to add a white background (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[14px] font-mono">#FFFFFF</code>) to an ecommerce photo cutout, or change a passport photo background color to white online while understanding CutColor&apos;s exact boundaries.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#4F46E5] bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                Pure White (#FFFFFF / RGB 255, 255, 255)
              </span>
              <span>•</span>
              <span>Single-Item Editor • No Batch or Auto-Crop</span>
            </div>
          </div>
        </section>

        {/* Content Body */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
            {/* 1. Visual Demonstration of Pure White (#FFFFFF) Product Cutout */}
            <div className="bg-[#F9FAFB] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-[20px] font-headline font-bold text-[#111827]">
                    Ecommerce Photo Cutout: Desk Shot vs. Pure White (#FFFFFF) Composite
                  </h2>
                  <p className="text-[13px] text-[#6B7280]">
                    Real output from CutColor&apos;s in-browser <code className="font-mono text-[12px]">isnet_fp16</code> product bg remover composited over solid <code className="font-mono text-[12px]">#FFFFFF</code>.
                  </p>
                </div>
                <span className="text-[12px] font-mono bg-white px-3 py-1 rounded-lg border border-[#E5E7EB] text-[#111827] self-start sm:self-auto">
                  1200 × 896 px
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-white p-3 rounded-xl border border-[#E5E7EB]">
                  <div className="aspect-[1200/896] w-full overflow-hidden rounded-lg bg-[#F3F4F6]">
                    <img
                      src="/assets/samples/headphones_original.jpg"
                      alt="Original product photograph before background removal"
                      width={600}
                      height={448}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[12px] text-[#6B7280]">
                    <span className="font-medium text-[#111827]">1. Source Product Photo</span>
                    <span>Natural room backdrop</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#E5E7EB]">
                  <div
                    className="aspect-[1200/896] w-full overflow-hidden rounded-lg border border-[#E5E7EB]/60"
                    style={{ backgroundColor: '#FFFFFF' }}
                  >
                    <img
                      src="/assets/samples/headphones_transparent.png"
                      alt="Ecommerce photo cutout composited on pure white #FFFFFF background"
                      width={600}
                      height={448}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[12px] text-[#6B7280]">
                    <span className="font-medium text-[#111827]">2. Pure White (#FFFFFF) Output</span>
                    <span className="font-mono text-[#4F46E5]">RGB(255, 255, 255)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Lighting & Shooting Setup for Clean Product Edges */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Photography &amp; Lighting Tips to Add a White Background Cleanly
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Even a physical white poster board or lightbox usually photographs as off-white or light gray (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#E5E7EB</code> to <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#F3F4F6</code>) because of camera exposure metering. Using a digital white bg maker to fill the canvas with <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code> ensures uniform digital white, provided the source photo has clear edge contrast:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-[13px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="font-semibold text-[#111827] text-[15px] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-[#4F46E5]">contrast</span>
                    Avoid White-on-White Bleed
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    When photographing white shoes, ceramic mugs, or white packaging, place them in front of a neutral mid-gray, wooden, or colored surface rather than a white wall so the neural model can detect the outer boundary.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="font-semibold text-[#111827] text-[15px] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-[#4F46E5]">wb_twilight</span>
                    Minimize Harsh Base Shadows
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    A single hard overhead light casts a dark contact shadow directly underneath the product base. If the shadow is nearly as dark as a black product, the model may include a sliver of the shadow in the cutout. Use diffused window light or two angled lamps.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="font-semibold text-[#111827] text-[15px] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-[#4F46E5]">center_focus_strong</span>
                    Keep Full Depth of Field
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Disable smartphone &quot;Portrait Blur&quot; mode when shooting products. Artificial bokeh blurs the rear handles, straps, or box corners, making the alpha transition appear overly soft against crisp white.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Explicit Tool Limits & Non-Certification Disclosure */}
            <div className="p-6 sm:p-8 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] text-amber-700">info</span>
                <h2 className="text-[19px] font-headline font-bold text-amber-950">
                  Real Tool Limits for Product &amp; ID Photos (Read Before Starting)
                </h2>
              </div>
              <p className="text-[14px] text-amber-950 leading-relaxed">
                CutColor is a lightweight, single-image background remover and solid-color compositor. Whether you want to add a white background to a store item or change a passport photo background color to white online for a general badge or profile portrait, please note that CutColor does <strong>not</strong> certify or guarantee compliance with official government ID or third-party marketplace rules:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">1. No Batch Editing</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    CutColor processes one image at a time in your browser tab. Bulk folder uploads and multi-image queues are not supported.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">2. No Automatic Cropping or Resizing</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Exports retain your exact original pixel dimensions. CutColor does not automatically crop to a 1:1 square, enforce an 85% frame-fill ratio, or resize to marketplace templates.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">3. No Synthetic Drop Shadows or Reflections</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    CutColor replaces the background with a flat solid color (<code className="font-mono text-[12px]">#FFFFFF</code>). It does not generate artificial 3D floor shadows or mirror reflections.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">4. Clear Glass &amp; Reflective Metals</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Transparent glass bottles, eyewear lenses, and chrome surfaces that reflect the surrounding room may retain original background color casts inside translucent regions.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. Focused Product White-Background FAQ */}
            <div className="pt-8 border-t border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Product White Background Questions
                </h2>
                <p className="text-[14px] text-[#6B7280]">
                  Specific answers on RGB values, export formats, and single-item product workflows.
                </p>
              </div>

              <div className="space-y-4 text-[14px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Is CutColor&apos;s White preset exact RGB(255, 255, 255)?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    Yes. Selecting the <strong>White</strong> swatch fills the HTML5 Canvas background layer with hex <code className="text-[#4F46E5] font-mono">#FFFFFF</code>, which corresponds to exact <code className="text-[#4F46E5] font-mono">RGB(255, 255, 255)</code> across every background pixel where <code className="font-mono text-[12px]">Alpha = 0</code>.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Should I download a white-background product photo as JPG or PNG?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    If your photo is ready to upload to an online catalog, choose <strong>Download JPG — White</strong> for a compact file size (encoded at 95% JPEG quality). If you plan to crop, center, or add text badges in another editor first, download the <strong>Transparent PNG</strong> so you can position the product freely before flattening.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Does CutColor alter the colors or printed text on my product?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    No. CutColor does not run generative AI inpainting over your subject. The neural mask only modifies the alpha transparency channel, leaving all opaque foreground RGB pixels identical to your original photograph.
                  </p>
                </div>
              </div>
            </div>

            {/* Related Guides & Internal Links */}
            <div className="pt-8 border-t border-[#E5E7EB]">
              <h2 className="text-[18px] font-headline font-bold text-[#111827] mb-3">
                Related Guides &amp; Architecture
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px]">
                <a
                  href="/how-to-make-a-background-transparent"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Transparent PNG Guide</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">32-bit RGBA alpha verification</span>
                </a>
                <a
                  href="/change-photo-background-color"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Change Photo Background Color</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">17 color presets &amp; HEX picker</span>
                </a>
                <a
                  href="/how-it-works"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">How CutColor Works</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">In-browser WebAssembly pipeline</span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[18px] text-[#111827]">
                  Place a product photo on pure white (#FFFFFF)
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-0.5">
                  Upload a single product photo or test with our sample headphone image on the homepage.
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
                <span>Open Product White BG Tool</span>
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
