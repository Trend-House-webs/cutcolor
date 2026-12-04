import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { EditorialAttribution } from '../components/EditorialAttribution';
import { SvgIcon } from '../components/SvgIcon';

interface TransparentPngGuidePageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal?: () => void;
}

const TRANSPARENT_PNG_QUESTIONS = [
  {
    question: 'How do I make a photo background transparent?',
    answer:
      'Open the CutColor homepage tool, upload your JPG, PNG, or WebP image (up to 10 MB), and wait for the browser-based cutout to finish. Keep the background swatch set to Transparent (the checkerboard preview) and click Download PNG to save your 32-bit alpha file.',
  },
  {
    question: 'How can I download a transparent PNG from a JPG?',
    answer:
      'Upload your flat 24-bit JPG photo into CutColor. The client-side segmentation model generates an 8-bit alpha opacity mask for the subject and combines it with your original RGB pixels. Click Download PNG while Transparent mode is active to convert the JPG into a 32-bit RGBA PNG.',
  },
  {
    question: 'Does JPG support transparency?',
    answer:
      'No. The JPEG format only stores three 8-bit color channels (Red, Green, and Blue) and has no fourth channel for alpha opacity. Saving any cutout as a JPG forces transparent pixels to flatten onto a solid color such as pure white (#FFFFFF).',
  },
  {
    question: 'Why does my transparent background look black?',
    answer:
      'Many operating system photo viewers, dark-mode mobile galleries, and clipboard paste actions render empty alpha channels (Alpha = 0) against a solid black or white window backdrop. To verify true transparency, drop the downloaded PNG onto a colored rectangle in Canva, Figma, Keynote, or a web browser.',
  },
  {
    question: 'How do I check whether a PNG has an alpha channel?',
    answer:
      'Before exporting in CutColor, toggle between dark charcoal (#0F172A) and light white (#FFFFFF) swatches to inspect the cutout edge for leftover halos, then switch back to Transparent and export as PNG. You can also inspect the file properties to confirm a 32-bit RGBA color depth.',
  },
];

export const TransparentPngGuidePage: React.FC<TransparentPngGuidePageProps> = ({
  onNavigateHome,
  onTriggerUpload,
  onOpenHelpModal,
}) => {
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
              How to Make a Photo Background Transparent
            </h1>

            {/* Opening 1-2 Sentence Direct Answer Block */}
            <p className="text-[16px] text-[#374151] mt-3 leading-relaxed max-w-3xl">
              To make a photo background transparent, upload your JPG, PNG, or WebP image to the{' '}
              <a
                href="/"
                onClick={e => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="text-[#4F46E5] hover:underline font-medium"
              >
                CutColor online background remover
              </a>
              , keep the <strong>Transparent</strong> checkerboard option selected after the in-browser cutout finishes, and export the file as a <strong>32-bit PNG</strong>. Unlike 24-bit JPG files, a 32-bit RGBA PNG stores an 8-bit alpha channel (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">Alpha = 0</code> for the removed background) so your subject layers cleanly over websites, slides, or custom designs.
            </p>

            <EditorialAttribution routePath="/how-to-make-a-background-transparent" />
          </div>
        </section>

        {/* Content Body */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
            {/* Quick Task Steps + Visual Figure */}
            <div className="bg-[#F9FAFB] p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827]">
                    Quick Steps to Export a Transparent PNG
                  </h2>
                  <p className="text-[14px] text-[#4B5563] mt-1">
                    Convert any flat photo into a 32-bit transparent cutout in your browser:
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
                  <span>Open Background Remover</span>
                </button>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0 m-0 text-[13px]">
                <li className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <span className="font-mono text-[12px] font-bold text-[#4F46E5]">Step 1</span>
                  <div className="font-semibold text-[#111827] text-[14px]">Upload JPG, PNG, or WebP</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Select an image up to 10 MB on the homepage tool. The <code className="font-mono text-[11px]">isnet_fp16</code> model runs locally in browser memory.
                  </p>
                </li>
                <li className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <span className="font-mono text-[12px] font-bold text-[#4F46E5]">Step 2</span>
                  <div className="font-semibold text-[#111827] text-[14px]">Verify Edges Against Swatches</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Preview your cutout over dark and light swatches to check for edge halos, then return to the <strong>Transparent</strong> swatch.
                  </p>
                </li>
                <li className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <span className="font-mono text-[12px] font-bold text-[#4F46E5]">Step 3</span>
                  <div className="font-semibold text-[#111827] text-[14px]">Click Download PNG</div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Always export as <strong>PNG</strong> to keep the 32-bit RGBA alpha channel at your full original resolution.
                  </p>
                </li>
              </ol>

              {/* Before / After Figure with Figcaption and CLS=0 dimensions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <figure className="bg-white p-3 rounded-xl border border-[#E5E7EB] m-0 flex flex-col justify-between">
                  <div className="aspect-[1200/896] w-full overflow-hidden rounded-lg bg-[#F3F4F6]">
                    <img
                      src="/assets/samples/product_headphones.jpg"
                      alt="Original 24-bit JPG studio headphones photo with opaque background before removal"
                      width={600}
                      height={448}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[12px] text-[#4B5563] leading-relaxed">
                    <strong className="text-[#111827]">Before (24-Bit JPG):</strong> Standard three-channel RGB image where every background pixel is 100% opaque.
                  </figcaption>
                </figure>

                <figure className="bg-white p-3 rounded-xl border border-[#E5E7EB] m-0 flex flex-col justify-between">
                  <div className="aspect-[1200/896] w-full overflow-hidden rounded-lg border border-[#E5E7EB]/60 checkerboard-pattern-sm">
                    <img
                      src="/assets/samples/headphones_transparent.png"
                      alt="Exported 32-bit RGBA transparent PNG cutout of studio headphones over checkerboard grid"
                      width={600}
                      height={448}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[12px] text-[#4B5563] leading-relaxed">
                    <strong className="text-[#111827]">After (32-Bit RGBA PNG):</strong> Defined product contours allow clean <code className="font-mono text-[11px]">Alpha = 0</code> background clearance while keeping untouched foreground RGB pixels.
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Key H2 #1: Why Transparent Images Need PNG */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Why Transparent Images Need PNG
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Standard flat photographs use three 8-bit color channels—Red, Green, and Blue (24-bit RGB). The JPEG (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">.jpg</code> / <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">.jpeg</code>) specification has no fourth channel for opacity, so exporting a cutout as a JPG forces all transparent areas to flatten onto solid white (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code>). When you export a PNG from CutColor, the file is encoded as 32-bit RGBA with an 8-bit alpha value from <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">0</code> to <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">255</code> for every pixel:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                  <div className="font-mono text-[12px] font-semibold text-[#4F46E5] mb-1">
                    Alpha = 0 (0% Opacity)
                  </div>
                  <div className="font-semibold text-[#111827] text-[15px] mb-1.5">
                    Cleared Background
                  </div>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed">
                    Background pixels with near-zero mask values (&lt; 8) are clamped to <code className="font-mono text-[12px]">0</code> so no faint ghosting remains around your cutout.
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                  <div className="font-mono text-[12px] font-semibold text-[#4F46E5] mb-1">
                    Alpha = 8 to 248 (Feathering)
                  </div>
                  <div className="font-semibold text-[#111827] text-[15px] mb-1.5">
                    Anti-Aliased Boundary
                  </div>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed">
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
                  <p className="text-[13px] text-[#4B5563] leading-relaxed">
                    Interior subject pixels (&gt; 248) are locked to full opacity while preserving 100% of your original RGB color values.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto pt-2">
                <table className="w-full text-left border-collapse text-[13px] bg-white rounded-xl overflow-hidden border border-[#E5E7EB]">
                  <thead>
                    <tr className="bg-[#F9FAFB] text-[#111827] border-b border-[#E5E7EB]">
                      <th className="py-2.5 px-4 font-semibold">Technical Property</th>
                      <th className="py-2.5 px-4 font-semibold">32-Bit PNG Export</th>
                      <th className="py-2.5 px-4 font-semibold">24-Bit JPG Export</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] text-[#374151]">
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Color Channels</td>
                      <td className="py-2.5 px-4 text-emerald-700 font-medium">Red, Green, Blue + Alpha (RGBA)</td>
                      <td className="py-2.5 px-4">Red, Green, Blue only (RGB)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Background Behavior</td>
                      <td className="py-2.5 px-4 text-emerald-700 font-medium">True see-through alpha channel</td>
                      <td className="py-2.5 px-4">Flattened to solid color (e.g. #FFFFFF)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Compression Type</td>
                      <td className="py-2.5 px-4">Lossless DEFLATE compression</td>
                      <td className="py-2.5 px-4">Lossy DCT compression (92% quality)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium">Best Use Case</td>
                      <td className="py-2.5 px-4">Figma, Canva, slides, logos, overlays</td>
                      <td className="py-2.5 px-4">Store catalogs, headshots, compact files</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Key H2 #2: How to Check the Alpha Channel */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                How to Check the Alpha Channel
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Default operating system image viewers often render empty alpha channels on a solid white or solid black window background, making it difficult to spot faint edge halos. Before or after downloading your PNG, run this quick contrast test—or use our editor to{' '}
                <a
                  href="/change-photo-background-color"
                  className="text-[#4F46E5] hover:underline font-medium"
                >
                  change a photo background to a solid color
                </a>{' '}
                temporarily for inspection:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-[#111827] text-[15px]">
                    <span className="w-6 h-6 rounded-md bg-slate-900 text-white flex items-center justify-center text-[12px] font-bold">
                      A
                    </span>
                    Dark Backdrop Inspection (#0F172A)
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Preview your cutout over a dark charcoal or navy swatch in CutColor before switching back to Transparent, or drop the exported PNG over a dark rectangle in Figma or Canva. Dark backdrops expose leftover bright fringe around hair and shoulders.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-[#111827] text-[15px]">
                    <span className="w-6 h-6 rounded-md bg-slate-100 border border-slate-300 text-[#111827] flex items-center justify-center text-[12px] font-bold">
                      B
                    </span>
                    Light Backdrop Inspection (#FFFFFF)
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Preview the same cutout against pure white (<code className="font-mono text-[12px]">#FFFFFF</code>). Light backdrops reveal whether dark contact shadow fragments near product bases, shoes, or collar lines were completely cleared. If your end goal is a catalog listing, see how to{' '}
                    <a
                      href="/white-background-for-product-photos"
                      className="text-[#4F46E5] hover:underline font-medium"
                    >
                      add a pure white background to a product photo
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Key H2 #3: Common Edge Problems (Honest Edge-Case Note) */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Common Edge Problems
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Because CutColor computes segmentation on a normalized 1024×1024 inference grid in browser memory and maps the mask back to your full resolution, certain edge cases and workflow mistakes can affect transparency:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] flex items-center gap-1.5">
                    <SvgIcon name="report_problem" size={16} className="text-amber-600" />
                    Fine Stray Hair &amp; Semi-Transparent Glass
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Individual flyaway hair strands, sheer fabrics, clear glass bottles, and fine mesh still contain the original RGB colors of whatever was behind them in the source photo, which can leave a faint color halo on contrasting backdrops.
                  </p>
                </div>

                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] flex items-center gap-1.5">
                    <SvgIcon name="report_problem" size={16} className="text-amber-600" />
                    Low-Contrast Subject Boundaries
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    A white shirt against a white wall or dark hair against deep room shadows can cause the alpha boundary to clip inward or include a sliver of the wall. Shoot subjects against a contrasting backdrop whenever possible.
                  </p>
                </div>

                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                    <SvgIcon name="cancel" size={16} />
                    Screenshotting the Checkerboard Preview
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    The gray-and-white checkerboard in the editor is only a visual indicator of transparency. Taking a screenshot bakes those gray squares into the image. Always click <strong>Download PNG</strong>.
                  </p>
                </div>

                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                    <SvgIcon name="cancel" size={16} />
                    Chat App JPEG Re-Compression
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Sending a transparent PNG as a standard photo in mobile chat apps often re-encodes it as a 24-bit JPEG, turning the background solid white or black. Send the file as a document attachment instead.
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Mapped AEO & GEO Questions (Plain text in prerendered HTML, 40-60 words each) */}
            <div className="pt-8 border-t border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Transparent PNG &amp; Alpha Channel Questions
                </h2>
                <p className="text-[14px] text-[#4B5563]">
                  Direct, factual answers about creating and verifying transparent PNG files in CutColor.
                </p>
              </div>

              <div className="space-y-4 text-[14px]">
                {TRANSPARENT_PNG_QUESTIONS.map((item, idx) => (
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
                    Upload an image now and download a 32-bit transparent PNG →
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
                    Replace transparent areas with 17 presets or any custom HEX shade →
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
                    Prepare single-item #FFFFFF product cutouts and check white edges →
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[18px] text-[#111827]">
                  Export a 32-bit transparent PNG now
                </h3>
                <p className="text-[13px] text-[#4B5563] mt-0.5">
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
                <SvgIcon name="cloud_upload" size={18} />
                <span>Open Transparent PNG Tool</span>
              </button>
            </div>
          </div>
        </section>

        <AdSenseUnit />
      </main>

      <Footer onOpenLegalModal={() => {}} onNavigateHome={onNavigateHome} />
    </div>
  );
};
