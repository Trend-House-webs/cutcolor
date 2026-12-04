import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { EditorialAttribution } from '../components/EditorialAttribution';
import { LegalModal, LegalDocType } from '../components/LegalPages';
import { SvgIcon } from '../components/SvgIcon';

interface WhiteBackgroundGuidePageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal: () => void;
}

const WHITE_BG_PRODUCT_QUESTIONS = [
  {
    question: 'How do I add a white background to a product photo?',
    answer:
      'Upload your single product image on the CutColor homepage. Once the automatic cutout completes in the editor workspace, click the White (#FFFFFF) preset swatch in the sidebar, inspect the product edges with the zoom controls, and export your finished image as a JPG or PNG.',
  },
  {
    question: 'Can I make a product photo background pure white online?',
    answer:
      "Yes. Selecting CutColor's White preset fills the HTML5 2D Canvas layer behind your cutout with exact hex #FFFFFF—corresponding to RGB(255, 255, 255)—eliminating the gray or warm yellow cast that physical white backdrops often show under camera exposure metering.",
  },
  {
    question: 'Will a white product cut out cleanly against a white background?',
    answer:
      'Low contrast between a white product (such as white sneakers, porcelain mugs, or white boxes) and a white or very light shooting backdrop can cause edge bleed during segmentation. For crisp boundaries, photograph light-colored products in front of a contrasting mid-gray, darker, or colored surface first.',
  },
  {
    question: 'Does the tool crop my product image to marketplace dimensions?',
    answer:
      'No. CutColor preserves your original source pixel dimensions and only replaces the background behind the subject. It does not auto-crop to square aspect ratios, enforce frame-fill percentages, add synthetic drop shadows, support batch uploads, or certify compliance with Amazon, eBay, Shopify, or passport specifications.',
  },
];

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
              Add a Pure White Background to a Product Photo
            </h1>

            {/* Opening 1-2 Sentence Direct Answer Block */}
            <p className="text-[16px] text-[#374151] mt-3 leading-relaxed max-w-3xl">
              To add a pure white background to a product photo, upload your item to the{' '}
              <a
                href="/"
                onClick={e => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="text-[#4F46E5] hover:underline font-medium"
              >
                CutColor background remover tool
              </a>
              , let the in-browser model isolate the product, select the <strong>White (<code className="font-mono text-[14px]">#FFFFFF</code>)</strong> swatch in the editor, and export a solid-color JPG or PNG. Because physical white paper or lightboxes often photograph as light gray under camera metering, compositing onto digital <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">RGB(255, 255, 255)</code> creates a uniform white backdrop while leaving your product&apos;s original RGB pixels untouched.
            </p>

            <EditorialAttribution routePath="/white-background-for-product-photos" />
          </div>
        </section>

        {/* Content Body */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
            {/* Key H2 #1: Four Steps to a White Product Background */}
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                    Four Steps to a White Product Background
                  </h2>
                  <p className="text-[15px] text-[#4B5563] mt-1 leading-relaxed">
                    Place a single product shot onto exact <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code> directly in your browser tab:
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
                  className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors inline-flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <SvgIcon name="cloud_upload" size={18} />
                  <span>Upload Product Photo</span>
                </button>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0 text-[13px]">
                <li className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-50 border border-indigo-200 text-[#4F46E5] font-mono text-[12px] font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <h3 className="font-headline font-semibold text-[#111827] text-[15px]">
                      Upload a Contrasting Source Photo
                    </h3>
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Drop a JPG, PNG, or WebP product photo (up to 10 MB) into CutColor. Ensure the product was photographed against a surface that contrasts with its outer edges.
                  </p>
                </li>

                <li className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-50 border border-indigo-200 text-[#4F46E5] font-mono text-[12px] font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <h3 className="font-headline font-semibold text-[#111827] text-[15px]">
                      Run In-Browser Segmentation
                    </h3>
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    The local <code className="font-mono text-[12px]">isnet_fp16</code> model computes the foreground mask and maps it back to your full natural resolution without altering printed labels or textures.
                  </p>
                </li>

                <li className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-50 border border-indigo-200 text-[#4F46E5] font-mono text-[12px] font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <h3 className="font-headline font-semibold text-[#111827] text-[15px]">
                      Select the Pure White (#FFFFFF) Swatch
                    </h3>
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Click the <strong>White</strong> preset in the editor sidebar to fill the HTML5 2D Canvas layer behind the product with <code className="font-mono text-[12px]">RGB(255, 255, 255)</code>, or explore other shades in our{' '}
                    <a
                      href="/change-photo-background-color"
                      className="text-[#4F46E5] hover:underline font-medium"
                    >
                      solid background color guide
                    </a>
                    .
                  </p>
                </li>

                <li className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-50 border border-indigo-200 text-[#4F46E5] font-mono text-[12px] font-bold flex items-center justify-center shrink-0">
                      4
                    </span>
                    <h3 className="font-headline font-semibold text-[#111827] text-[15px]">
                      Export as JPG or Transparent PNG
                    </h3>
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Click <strong>Download JPG</strong> for a ready-to-use white-background file, or{' '}
                    <a
                      href="/how-to-make-a-background-transparent"
                      className="text-[#4F46E5] hover:underline font-medium"
                    >
                      make the photo background transparent
                    </a>{' '}
                    as a 32-bit PNG if you plan to crop and center the item in a layout tool first.
                  </p>
                </li>
              </ol>

              {/* Visual Demonstration wrapped in semantic <figure> and <figcaption> with CLS=0 */}
              <div className="bg-[#F9FAFB] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[18px] font-headline font-bold text-[#111827]">
                      Before &amp; After: Studio Product Cutout on Pure White (#FFFFFF)
                    </h3>
                    <p className="text-[13px] text-[#4B5563]">
                      Real output from CutColor&apos;s in-browser <code className="font-mono text-[12px]">isnet_fp16</code> segmentation composited over <code className="font-mono text-[12px]">#FFFFFF</code>.
                    </p>
                  </div>
                  <span className="text-[12px] font-mono bg-white px-3 py-1 rounded-lg border border-[#E5E7EB] text-[#111827] self-start sm:self-auto">
                    1200 × 896 px
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <figure className="bg-white p-3 rounded-xl border border-[#E5E7EB] m-0 flex flex-col justify-between">
                    <div className="aspect-[1200/896] w-full overflow-hidden rounded-lg bg-[#F3F4F6]">
                      <img
                        src="/assets/samples/headphones_original.jpg"
                        alt="Original wireless headphones product photograph on a natural surface before background removal"
                        width={600}
                        height={448}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover block"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[12px] text-[#4B5563] leading-relaxed">
                      <strong className="text-[#111827]">1. Source Product Photo:</strong> Clear contrast between the dark earcups and the background surface gives the segmentation model a defined edge boundary.
                    </figcaption>
                  </figure>

                  <figure className="bg-white p-3 rounded-xl border border-[#E5E7EB] m-0 flex flex-col justify-between">
                    <div
                      className="aspect-[1200/896] w-full overflow-hidden rounded-lg border border-[#E5E7EB]/60"
                      style={{ backgroundColor: '#FFFFFF' }}
                    >
                      <img
                        src="/assets/samples/headphones_transparent.png"
                        alt="Wireless headphones product cutout composited over a pure white (#FFFFFF) background"
                        width={600}
                        height={448}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover block"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[12px] text-[#4B5563] leading-relaxed">
                      <strong className="text-[#111827]">2. Pure White (#FFFFFF) Output:</strong> Background pixels are replaced with exact <code className="font-mono text-[11px]">RGB(255, 255, 255)</code> while keeping original foreground highlights intact.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Key H2 #2: Check White Edges Before Export */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Check White Edges Before Export
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Placing a product over pure white (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code>) works best when the source photograph has clean edge separation. Use the zoom controls in CutColor&apos;s editor to review these three edge conditions before downloading:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-[13px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="font-semibold text-[#111827] text-[15px] flex items-center gap-1.5">
                    <SvgIcon name="contrast" size={18} className="text-[#4F46E5]" />
                    Prevent White-on-White Edge Bleed
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    When photographing white shoes, ceramic mugs, or white packaging, place them in front of a neutral mid-gray, wooden, or colored surface rather than a white wall so the neural model does not clip the bright product edge.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="font-semibold text-[#111827] text-[15px] flex items-center gap-1.5">
                    <SvgIcon name="wb_twilight" size={18} className="text-[#4F46E5]" />
                    Inspect Contact Shadows at the Base
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    A hard overhead lamp can cast a dense black shadow underneath a dark product base, causing a thin dark sliver to remain attached to the bottom edge. Diffused side or window lighting helps the cutout clear the base cleanly.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="font-semibold text-[#111827] text-[15px] flex items-center gap-1.5">
                    <SvgIcon name="center_focus_strong" size={18} className="text-[#4F46E5]" />
                    Avoid Artificial Portrait Blur
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Disable smartphone &quot;Portrait Mode&quot; bokeh when shooting products. Synthetic blur softens rear straps, handles, and box corners, which can look fuzzy against a high-contrast <code className="font-mono text-[12px]">#FFFFFF</code> background.
                  </p>
                </div>
              </div>
            </div>

            {/* Key H2 #3: What CutColor Does Not Crop or Certify */}
            <div className="p-6 sm:p-8 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-4">
              <div className="flex items-center gap-2">
                <SvgIcon name="info" size={22} className="text-amber-700" />
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-amber-950">
                  What CutColor Does Not Crop or Certify
                </h2>
              </div>
              <p className="text-[14px] text-amber-950 leading-relaxed">
                CutColor is a focused, single-image background remover and solid-color compositor. To keep expectations accurate, please review what the tool does <strong>not</strong> do when preparing store items or ID portrait drafts:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">1. No Automatic Marketplace Cropping or Resizing</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Exports retain your exact original pixel dimensions. CutColor does not auto-crop to a 1:1 square, enforce an 85% frame-fill ratio, or certify compliance with Amazon, eBay, Shopify, or government passport rules.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">2. Single-Image Workflow (No Batch Editing)</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    CutColor processes one image at a time in your browser tab. Bulk folder uploads and multi-image queues are not supported.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">3. No Synthetic Drop Shadows or Reflections</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    CutColor fills the background layer with a flat solid color (<code className="font-mono text-[12px]">#FFFFFF</code>). It does not generate artificial 3D floor shadows or mirror reflections.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div className="font-semibold text-[#111827]">4. Clear Glass &amp; Reflective Metals</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Transparent glass bottles, eyewear lenses, and chrome surfaces that reflect the surrounding room may retain original background color casts inside translucent areas.
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Mapped AEO & GEO Questions (Plain text in prerendered HTML, 40-60 words each) */}
            <div className="pt-8 border-t border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Product White Background Questions
                </h2>
                <p className="text-[14px] text-[#4B5563]">
                  Direct answers on pure white (#FFFFFF) product cutouts, white-on-white contrast, and tool boundaries.
                </p>
              </div>

              <div className="space-y-4 text-[14px]">
                {WHITE_BG_PRODUCT_QUESTIONS.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5"
                  >
                    <h3 className="font-semibold text-[#111827] text-[15px]">
                      {item.question}
                    </h3>
                    <p className="text-[#4B5563] leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliberate Intent-Based Internal Cross-Linking */}
            <div className="pt-8 border-t border-[#E5E7EB]">
              <h2 className="text-[18px] font-headline font-bold text-[#111827] mb-3">
                Next Steps &amp; Related Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px]">
                <a
                  href="/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    Free Online Background Remover Tool
                  </span>
                  <span className="text-[12px] text-[#4B5563] mt-1">
                    Upload your product photo and apply a pure #FFFFFF white background →
                  </span>
                </a>
                <a
                  href="/how-to-make-a-background-transparent"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    How to Make a Photo Background Transparent
                  </span>
                  <span className="text-[12px] text-[#4B5563] mt-1">
                    Export a 32-bit RGBA transparent PNG for custom cropping in Canva or Figma →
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
                    Choose from 17 solid color presets or enter a custom brand HEX code →
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[18px] text-[#111827]">
                  Place a product photo on pure white (#FFFFFF)
                </h3>
                <p className="text-[13px] text-[#4B5563] mt-0.5">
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
                <SvgIcon name="cloud_upload" size={18} />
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
