import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { LegalModal, LegalDocType } from '../components/LegalPages';

interface TransparentPngGuidePageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal: () => void;
}

export const TransparentPngGuidePage: React.FC<TransparentPngGuidePageProps> = ({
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
        currentView="transparent-png-guide"
        onNavigateHome={onNavigateHome}
        onTriggerUpload={onTriggerUpload}
        onOpenHelpModal={onOpenHelpModal}
      />

      <main className="flex-1">
        {/* Hero Section */}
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
              <span className="text-[#111827] font-medium">Transparent PNG Guide</span>
            </nav>

            <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
              32-Bit RGBA Alpha Channel Guide
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
              How to Make an Image Background Transparent Free (32-Bit PNG Maker Guide)
            </h1>
            <p className="text-[16px] text-[#4B5563] mt-3 leading-relaxed max-w-3xl">
              Learn how to make a background transparent free using an in-browser transparent PNG maker, how to preserve transparent PNG alpha channel data in a full-resolution PNG cutout, and why JPEG files flatten transparency to solid white.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#4F46E5] bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                32-Bit RGBA PNG Cutout
              </span>
              <span>•</span>
              <span>Full-Resolution HD Background Remover Output</span>
            </div>
          </div>
        </section>

        {/* Content Body */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
            {/* 1. How the 32-Bit Alpha Channel Works */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                How to Preserve Transparent PNG Alpha Channel Data
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Standard flat photographs use three 8-bit color channels—Red, Green, and Blue (24-bit RGB). When you use an HD background remover and transparent PNG maker to make a background transparent free, the exported PNG cutout is encoded with a fourth 8-bit channel called the <strong>alpha channel</strong> (32-bit RGBA), which stores an opacity value from <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">0</code> to <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">255</code> for every pixel:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                  <div className="font-mono text-[12px] font-semibold text-[#4F46E5] mb-1">
                    Alpha = 0 (0% Opacity)
                  </div>
                  <div className="font-semibold text-[#111827] text-[15px] mb-1.5">
                    Removed Background
                  </div>
                  <p className="text-[13px] text-[#6B7280] leading-relaxed">
                    Background pixels with near-zero mask values (&lt; 8) are clamped to <code className="font-mono text-[12px]">0</code> so no faint ghosting or noise remains around your cutout.
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                  <div className="font-mono text-[12px] font-semibold text-[#4F46E5] mb-1">
                    Alpha = 8 to 248 (Feathering)
                  </div>
                  <div className="font-semibold text-[#111827] text-[15px] mb-1.5">
                    Anti-Aliased Boundary
                  </div>
                  <p className="text-[13px] text-[#6B7280] leading-relaxed">
                    Intermediate opacity values along hair, fabric, and curved product edges prevent jagged stair-stepped outlines when layered over new designs.
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                  <div className="font-mono text-[12px] font-semibold text-[#4F46E5] mb-1">
                    Alpha = 255 (100% Opacity)
                  </div>
                  <div className="font-semibold text-[#111827] text-[15px] mb-1.5">
                    Untouched Subject RGB
                  </div>
                  <p className="text-[13px] text-[#6B7280] leading-relaxed">
                    Interior subject pixels (&gt; 248) are locked to full opacity while preserving 100% of your original RGB color values.
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Why JPG Flattens Alpha to Solid White */}
            <div className="p-6 sm:p-8 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] text-amber-700">warning</span>
                <h2 className="text-[19px] font-headline font-bold text-amber-950">
                  Why Exporting or Resaving as JPG Destroys Transparency
                </h2>
              </div>
              <p className="text-[14px] text-amber-950 leading-relaxed">
                The JPEG (<code className="font-mono text-[12px]">.jpg</code> / <code className="font-mono text-[12px]">.jpeg</code>) specification only supports 24-bit RGB or CMYK color spaces—it has no data structure for an alpha channel. When any image editor or browser saves a transparent canvas as a JPG, all transparent pixels (<code className="font-mono text-[12px]">Alpha = 0</code>) must be flattened onto a solid fill color.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px] bg-white rounded-xl overflow-hidden border border-amber-200">
                  <thead>
                    <tr className="bg-amber-100/60 text-amber-950 border-b border-amber-200">
                      <th className="py-2.5 px-4 font-semibold">Technical Property</th>
                      <th className="py-2.5 px-4 font-semibold">32-Bit PNG Export</th>
                      <th className="py-2.5 px-4 font-semibold">24-Bit JPG Export</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-100 text-[#374151]">
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Color Channels</td>
                      <td className="py-2.5 px-4 text-emerald-700 font-medium">Red, Green, Blue + Alpha (RGBA)</td>
                      <td className="py-2.5 px-4">Red, Green, Blue only (RGB)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Background Behavior</td>
                      <td className="py-2.5 px-4 text-emerald-700 font-medium">True see-through background</td>
                      <td className="py-2.5 px-4">Flattened to solid color (e.g. #FFFFFF)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Compression Type</td>
                      <td className="py-2.5 px-4">Lossless DEFLATE compression</td>
                      <td className="py-2.5 px-4">Lossy DCT compression (95% quality)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Best Use Case</td>
                      <td className="py-2.5 px-4">Figma, Canva, slides, logos, overlays</td>
                      <td className="py-2.5 px-4">Store listings, headshots, smaller file sizes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. How to Verify Transparency After Export */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                How to Verify Your Transparent PNG After Export
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Many default operating system photo viewers display transparent PNGs on a white or black window background, making it hard to tell at a glance whether the alpha channel is intact or if faint edge halos remain. Use this two-step verification check before publishing:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-[#111827] text-[15px]">
                    <span className="w-6 h-6 rounded-md bg-slate-900 text-white flex items-center justify-center text-[12px] font-bold">
                      A
                    </span>
                    Dark Backdrop Test (#0F172A)
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Place your exported PNG over a dark charcoal or navy rectangle in your design tool (or preview it with CutColor&apos;s Charcoal preset before switching back to Transparent). Dark backdrops immediately reveal any leftover bright fringe or white halo around hair and shoulders.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-[#111827] text-[15px]">
                    <span className="w-6 h-6 rounded-md bg-slate-100 border border-slate-300 text-[#111827] flex items-center justify-center text-[12px] font-bold">
                      B
                    </span>
                    Light Backdrop Test (#F8FAFC)
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Test the same cutout over a bright white or pastel rectangle. Light backdrops reveal whether dark shadow fragments near feet, product bases, or collar lines were completely cleared.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. Common Mistakes That Strip Alpha Transparency */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Common Mistakes That Accidentally Strip Transparency
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                    Screenshotting the Checkerboard Preview
                  </div>
                  <p className="text-[#6B7280] leading-relaxed">
                    The gray-and-white checkerboard in the editor is only a visual indicator of transparency. Taking a screenshot bakes those gray squares directly into the image. Always click <strong>Download PNG — Transparent</strong>.
                  </p>
                </div>

                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                    Sending PNGs Through Standard Chat Compression
                  </div>
                  <p className="text-[#6B7280] leading-relaxed">
                    Many mobile messaging apps automatically convert standard photo attachments to JPEG to save data, turning transparent backgrounds solid white or black. Send the file as a document/file attachment or via cloud storage.
                  </p>
                </div>

                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                    Copying &amp; Pasting via Non-Alpha Clipboards
                  </div>
                  <p className="text-[#6B7280] leading-relaxed">
                    Right-clicking and copying an image into older system clipboards can replace the alpha channel with a solid black background. Import the downloaded <code className="font-mono text-[12px]">.png</code> file directly into your design canvas.
                  </p>
                </div>

                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                    Translucent Glass or Mesh Expectations
                  </div>
                  <p className="text-[#6B7280] leading-relaxed">
                    While the alpha mask handles outer subject boundaries, clear glass, tinted lenses, or fine mesh still contain the RGB colors of whatever was behind them in the original photo.
                  </p>
                </div>
              </div>
            </div>

            {/* 5. Focused FAQ on Alpha Channels & PNG Exports */}
            <div className="pt-8 border-t border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Transparent PNG &amp; Alpha Channel Questions
                </h2>
                <p className="text-[14px] text-[#6B7280]">
                  Technical answers on PNG file sizes, color profiles, and transparency preservation.
                </p>
              </div>

              <div className="space-y-4 text-[14px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Why is my exported transparent PNG file larger than the original JPG?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    JPEG uses lossy compression that discards high-frequency detail, whereas PNG uses lossless compression and stores an additional 8-bit alpha channel alongside full-resolution RGB data. This ensures zero compression blocks appear along your cutout edges.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Why does my transparent PNG show a black or white background in my phone gallery?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    Mobile gallery apps render transparent areas against their own UI theme color (white in light mode, black in dark mode). When you place the PNG into Canva, Figma, Keynote, or a webpage, the background will be transparent.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Does CutColor downscale the resolution of transparent PNG exports?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    No. While the segmentation mask is computed on a normalized 1024×1024 tensor for speed, the resulting alpha mask is scaled back to your photo&apos;s exact original pixel dimensions and applied directly to your untouched original RGB pixels.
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
                  href="/white-background-for-product-photos"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">White Background for Products</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">Single-item #FFFFFF product guide</span>
                </a>
                <a
                  href="/change-photo-background-color"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">Change Photo Background Color</span>
                  <span className="text-[12px] text-[#6B7280] mt-1">17 presets &amp; custom HEX codes</span>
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
                  Export a 32-bit transparent PNG now
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-0.5">
                  Upload any JPG, PNG, or WebP photo up to 10 MB on the homepage tool.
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
                <span>Open Transparent PNG Tool</span>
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
