import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { SvgIcon } from '../components/SvgIcon';
import { COLOR_PRESETS } from '../data/samples';

interface ChangeColorGuidePageProps {
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal?: () => void;
}

const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Remove Background',
    detail:
      'Upload a JPG, PNG, or WebP photo on the homepage tool. CutColor isolates the subject in browser memory and clears background pixels to transparent (Alpha = 0).',
  },
  {
    step: '2',
    title: 'Pick from 17 Solid Preset Colors or Enter a Custom HEX Value',
    detail:
      'Click any of the 17 studio color swatches in the editor sidebar—such as Pure White (#FFFFFF), Navy (#1E3A8A), or Light Gray (#F3F4F6)—or type any 6-digit #RRGGBB code into the custom HEX field.',
  },
  {
    step: '3',
    title: 'Preview Edges Against Your Chosen Color',
    detail:
      'Use the zoom controls and Before/After toggle to inspect hair, shoulders, and object boundaries against the live solid-color HTML5 Canvas layer.',
  },
  {
    step: '4',
    title: 'Export as PNG or JPG',
    detail:
      'Download your finished image with the new solid color baked behind the subject as a lossless PNG or compact 95%-quality JPG at full original pixel dimensions.',
  },
];

export const ChangeColorGuidePage: React.FC<ChangeColorGuidePageProps> = ({
  onNavigateHome,
  onTriggerUpload,
  onOpenHelpModal,
}) => {
  const colorSwapExamples = [
    {
      name: 'Corporate Navy',
      hex: '#1E3A8A',
      rgb: 'RGB(30, 58, 138)',
      useCase: 'Executive bios, LinkedIn portraits, and speaker profiles',
      cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    },
    {
      name: 'Light Gray Slate',
      hex: '#F3F4F6',
      rgb: 'RGB(243, 244, 246)',
      useCase: 'Neutral directory headshots and soft studio framing',
      cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    },
    {
      name: 'Vibrant Blue',
      hex: '#2563EB',
      rgb: 'RGB(37, 99, 235)',
      useCase: 'Creator avatars, YouTube thumbnails, and team badges',
      cutoutUrl: '/assets/samples/casual_male_cutout.png',
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header
        currentView="change-color-guide"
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
              <span className="text-[#111827] font-medium">Change Photo Background Color</span>
            </nav>

            <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
              Solid Color Replacement &amp; HEX Palette Guide
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
              Change a Photo Background Color Online
            </h1>
            <p className="text-[16px] text-[#4B5563] mt-3 leading-relaxed max-w-3xl">
              Remove a photo background, choose from 17 solid preset colors or enter a custom 6-digit HEX value (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[14px] font-mono">#RRGGBB</code>), preview the subject edges on the canvas, and export your image as a full-resolution PNG or JPG.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#4F46E5] bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                17 Solid Color Presets + Custom #RRGGBB
              </span>
              <span>•</span>
              <span>Export as Solid-Color PNG or JPG</span>
            </div>
          </div>
        </section>

        {/* Content Body */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
            {/* 1. The 4-Step Background Color Replacement Workflow */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                4-Step Workflow to Replace a Photo Background with a Solid Color
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Use the{' '}
                <a
                  href="/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="text-[#4F46E5] hover:underline font-medium"
                >
                  CutColor background remover and color changer tool
                </a>{' '}
                to swap any backdrop for a clean solid fill in four steps:
              </p>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 list-none p-0 m-0">
                {WORKFLOW_STEPS.map(item => (
                  <li
                    key={item.step}
                    className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-indigo-50 border border-indigo-200 text-[#4F46E5] font-mono text-[12px] font-bold flex items-center justify-center shrink-0">
                        {item.step}
                      </span>
                      <h3 className="font-headline font-semibold text-[#111827] text-[15px]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[13px] text-[#4B5563] leading-relaxed">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* 2. Visual Color-Swap Showcase */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Side-by-Side Solid Color Background Examples
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Compare how the same subject cutout looks when composited over three different solid HEX values for headshots, profile pictures, and creator thumbnails:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                {colorSwapExamples.map(ex => (
                  <div
                    key={ex.hex}
                    className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-2xs flex flex-col justify-between"
                  >
                    <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                      <div
                        className="aspect-[1200/896] w-full overflow-hidden rounded-xl border border-[#E5E7EB]"
                        style={{ backgroundColor: ex.hex }}
                      >
                        <img
                          src={ex.cutoutUrl}
                          alt={`Portrait cutout composited over ${ex.name} (${ex.hex}) solid background`}
                          width={600}
                          height={448}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-headline font-semibold text-[15px] text-[#111827]">
                          {ex.name}
                        </span>
                        <span className="font-mono text-[12px] text-[#4F46E5] font-semibold">
                          {ex.hex}
                        </span>
                      </div>
                      <div className="font-mono text-[11px] text-[#6B7280]">{ex.rgb}</div>
                      <p className="text-[12px] text-[#4B5563] pt-1 leading-relaxed">
                        {ex.useCase}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Reference Table of All 17 Built-In Presets */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                All 17 Built-In Solid Color Presets &amp; HEX Values
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                CutColor includes 17 one-click studio swatches in the editor sidebar, plus a custom HEX input field (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#RRGGBB</code>), native color spectrum picker, and screen eyedropper. If you specifically need a pure <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code> studio backdrop for store items, see our dedicated guide on how to{' '}
                <a
                  href="/white-background-for-product-photos"
                  className="text-[#4F46E5] hover:underline font-medium"
                >
                  add a white background to product photos
                </a>
                .
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-1">
                {COLOR_PRESETS.map((p, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-3 rounded-xl border border-[#E5E7EB] bg-white text-[13px] shadow-2xs"
                  >
                    <span
                      className="w-6 h-6 rounded-lg border border-[#D1D5DB] shrink-0"
                      style={{
                        backgroundColor: p.value === 'transparent' ? '#FFFFFF' : p.value,
                        backgroundImage:
                          p.value === 'transparent'
                            ? 'repeating-conic-gradient(#E5E7EB 0% 25%, transparent 0% 50%) 50% / 8px 8px'
                            : undefined,
                      }}
                    />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#111827] truncate">{p.name}</div>
                      <div className="text-[11px] font-mono text-[#6B7280]">
                        {p.textHex ? `#${p.textHex}` : 'Alpha = 0'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Color-Contrast & Edge Preview Rules */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                How to Preview Edges &amp; Choose PNG vs. JPG Export
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Because semi-transparent edge pixels (alpha values 8–248) blend with the solid fill layer beneath your cutout, reviewing the boundary before exporting helps you pick the best color and format:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    1. Match Ambient Brightness Along Hair Edges
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    If your portrait was photographed outdoors or in a bright room, light and mid-tone colors (Light Gray <code className="font-mono text-[12px]">#F3F4F6</code>, Beige <code className="font-mono text-[12px]">#F5F5DC</code>, Light Blue <code className="font-mono text-[12px]">#87CEEB</code>) blend with bright rim-lighting on hair more naturally than pitch black (<code className="font-mono text-[12px]">#000000</code>).
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    2. Maintain Clothing-to-Backdrop Contrast
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Avoid picking a background HEX code that matches the subject&apos;s jacket or shirt. Pair dark suits with Light Gray (<code className="font-mono text-[12px]">#F3F4F6</code>) or Sky Blue, and pair white shirts with Navy (<code className="font-mono text-[12px]">#1E3A8A</code>) or Dark Gray (<code className="font-mono text-[12px]">#374151</code>).
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    3. When to Export Solid-Color JPG
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Choose <strong>Download JPG</strong> when you want a compact file size (encoded at 95% JPEG quality) ready for immediate upload to LinkedIn, company directories, or web profiles.
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    4. When to Export PNG (Solid or Transparent)
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Choose <strong>Download PNG</strong> for lossless pixel edges around text or logos, or switch to the Transparent swatch if you want to{' '}
                    <a
                      href="/how-to-make-a-background-transparent"
                      className="text-[#4F46E5] hover:underline font-medium"
                    >
                      make a photo background transparent
                    </a>{' '}
                    for layering in Figma or Canva.
                  </p>
                </div>
              </div>
            </div>

            {/* 5. Focused Color Replacement FAQ */}
            <div className="pt-8 border-t border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Background Color Replacement Questions
                </h2>
                <p className="text-[14px] text-[#6B7280]">
                  Answers about custom HEX input, eyedropper sampling, and solid-color exports.
                </p>
              </div>

              <div className="space-y-4 text-[14px]">
                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Does changing the background color re-run the segmentation model?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    No. The segmentation model runs only once when you upload the image. Every color swatch or custom HEX change redraws the solid fill layer beneath your cached transparent cutout on the HTML5 2D Canvas in milliseconds.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Can I enter a 3-digit or 6-digit HEX code?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    Yes. The custom HEX input accepts standard 6-character codes (such as <code className="text-[#4F46E5] font-mono">2563EB</code>) as well as 3-character shorthand codes (such as <code className="text-[#4F46E5] font-mono">F00</code>, which automatically expands to <code className="text-[#4F46E5] font-mono">#FF0000</code>) and displays the live R, G, B channel breakdown.
                  </p>
                </div>

                <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <h3 className="font-semibold text-[#111827] text-[15px]">
                    Can I upload a custom background image or gradient instead of a solid color?
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed">
                    No. CutColor is built specifically for transparent cutouts and uniform solid-color fills. To place your subject over a custom photo or gradient, download the 32-bit transparent PNG and layer it in your preferred graphic editor.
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
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    Add a White Background to Product Photos
                  </span>
                  <span className="text-[12px] text-[#6B7280] mt-1">
                    Pure #FFFFFF product photography guide
                  </span>
                </a>
                <a
                  href="/how-to-make-a-background-transparent"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    Make a Photo Background Transparent
                  </span>
                  <span className="text-[12px] text-[#6B7280] mt-1">
                    32-bit RGBA alpha verification guide
                  </span>
                </a>
                <a
                  href="/how-it-works"
                  className="p-4 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <span className="font-medium text-[#111827] group-hover:text-[#4F46E5]">
                    How CutColor Works
                  </span>
                  <span className="text-[12px] text-[#6B7280] mt-1">
                    In-browser WebAssembly pipeline
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-headline font-semibold text-[18px] text-[#111827]">
                  Test all 17 solid color presets or custom HEX codes
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-0.5">
                  Upload your photo on the homepage to preview solid background colors in real time.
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
                <SvgIcon name="palette" size={18} />
                <span>Open Background Color Tool</span>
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

