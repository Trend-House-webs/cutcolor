import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdSenseUnit } from '../components/AdSenseUnit';
import { EditorialAttribution } from '../components/EditorialAttribution';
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
    title: 'Remove Background in Browser Memory',
    detail:
      'Upload a JPG, PNG, or WebP photo (up to 10 MB) on the homepage tool. CutColor isolates the subject via WebAssembly and clears background pixels to transparent (Alpha = 0).',
  },
  {
    step: '2',
    title: 'Pick from 17 Solid Presets or Enter a Custom HEX Value',
    detail:
      'Click any of the 17 studio color swatches in the editor sidebar—such as Pure White (#FFFFFF), Navy (#1E3A8A), or Light Gray (#F3F4F6)—or type any 6-digit #RRGGBB code into the custom HEX field.',
  },
  {
    step: '3',
    title: 'Preview Hair and Object Edges on Canvas',
    detail:
      'Use the zoom controls and Before/After toggle to inspect hair, shoulders, and object boundaries against the live solid-color HTML5 2D Canvas layer.',
  },
  {
    step: '4',
    title: 'Export as Solid-Color PNG or JPG',
    detail:
      'Download your finished image with the new solid color composited behind the subject as a lossless PNG or compact 92%-quality JPG at full original pixel dimensions.',
  },
];

const CHANGE_BG_COLOR_QUESTIONS = [
  {
    question: 'How do I change a photo’s background color online?',
    answer:
      'Upload your photo to CutColor to isolate the foreground subject in browser memory. In the editor sidebar, select any of the 17 solid color presets or enter a custom HEX code, preview the composite on the canvas, and download your image as a PNG or JPG.',
  },
  {
    question: 'Can I choose a custom HEX background color?',
    answer:
      'Yes. Along with 17 one-click studio swatches, the editor includes a custom HEX input field that accepts standard 6-digit (#RRGGBB) or 3-digit (#RGB) codes, a native color spectrum picker, and a screen eyedropper so you can match exact brand palette values.',
  },
  {
    question: 'Which solid background color works for a professional headshot?',
    answer:
      'Neutral Light Gray (#F3F4F6), soft Light Blue (#87CEEB), Corporate Navy (#1E3A8A), or clean White (#FFFFFF) work best for professional headshots. Choose a shade that contrasts clearly with your attire—pair dark jackets with light gray or soft blue, and pair light shirts with navy or charcoal.',
  },
  {
    question: 'Can I change a photo background to blue, white or gray?',
    answer:
      'Yes. CutColor provides built-in presets for Pure White (#FFFFFF), Light Gray (#F3F4F6), medium Gray (#808080), Dark Gray (#374151), vibrant Blue (#2563EB), Light Blue (#87CEEB), and Navy (#1E3A8A). Clicking any swatch updates the background layer behind your subject immediately.',
  },
  {
    question: 'Can I replace the background with a custom image or gradient?',
    answer:
      'No. CutColor currently supports transparent PNG exports and uniform solid background colors using the 17 presets or custom HEX values—it does not support custom background photos, multi-stop gradients, or AI-generated scenes. For custom backdrops, export a transparent PNG and layer it in a design editor.',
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
      useCase: 'High contrast behind light or mid-tone shirts; slight edge softness can appear on dark hair shadow boundaries.',
      cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    },
    {
      name: 'Light Gray Slate',
      hex: '#F3F4F6',
      rgb: 'RGB(243, 244, 246)',
      useCase: 'Blends naturally with bright ambient rim lighting along hair and shoulders for executive directory headshots.',
      cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    },
    {
      name: 'Vibrant Blue',
      hex: '#2563EB',
      rgb: 'RGB(37, 99, 235)',
      useCase: 'Bold solid fill for creator avatars and profile pictures; check textured hair edges at 100% zoom before export.',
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
              Change a Photo Background to a Solid Color
            </h1>

            {/* Opening 1-2 Sentence Direct Answer Block */}
            <p className="text-[16px] text-[#374151] mt-3 leading-relaxed max-w-3xl">
              To change a photo background to a solid color online, upload your image to the{' '}
              <a
                href="/"
                onClick={e => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="text-[#4F46E5] hover:underline font-medium"
              >
                CutColor background remover and color changer
              </a>
              , choose any of the 17 studio color presets or enter a custom 6-digit HEX code (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">#RRGGBB</code>), and export your image as a PNG or JPG. The solid color is drawn strictly behind the transparent cutout on an HTML5 2D Canvas without re-running the model or altering your subject&apos;s foreground colors.
            </p>

            <EditorialAttribution routePath="/change-photo-background-color" />
          </div>
        </section>

        {/* Content Body */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
            {/* Key H2 #1: Choose a Preset or Enter a HEX Color */}
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                    Choose a Preset or Enter a HEX Color
                  </h2>
                  <p className="text-[15px] text-[#4B5563] mt-1 leading-relaxed">
                    CutColor includes 17 one-click studio swatches plus a custom HEX input field (<code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#RRGGBB</code>), native color picker, and screen eyedropper. If you specifically need a pure <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">#FFFFFF</code> studio backdrop for e-commerce items, read our dedicated guide on how to{' '}
                    <a
                      href="/white-background-for-product-photos"
                      className="text-[#4F46E5] hover:underline font-medium"
                    >
                      add a pure white background to a product photo
                    </a>
                    .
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
                  <SvgIcon name="palette" size={18} />
                  <span>Open Color Changer Tool</span>
                </button>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 list-none p-0 m-0">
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

              {/* All 17 Built-In Presets Swatch Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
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

            {/* Key H2 #2: Preview Hair and Object Edges */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Preview Hair and Object Edges
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Because semi-transparent edge pixels (alpha values <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[13px] font-mono">8–248</code>) blend with the solid fill layer beneath your cutout, reviewing the subject boundary against different luminance levels helps you pick the most natural shade:
              </p>

              {/* Visual Color-Swap Showcase wrapped in <figure> and <figcaption> with CLS=0 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                {colorSwapExamples.map(ex => (
                  <figure
                    key={ex.hex}
                    className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-2xs flex flex-col justify-between m-0"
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
                          className="w-full h-full object-cover block"
                        />
                      </div>
                    </div>
                    <figcaption className="p-4 space-y-1">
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
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Edge-Case Note */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-[13px]">
                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    1. Match Ambient Brightness Along Hair Edges
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    If your portrait was photographed in a bright room or outdoors, light and mid-tone colors (Light Gray <code className="font-mono text-[12px]">#F3F4F6</code>, Beige <code className="font-mono text-[12px]">#F5F5DC</code>, Light Blue <code className="font-mono text-[12px]">#87CEEB</code>) blend with bright rim-lighting on hair more naturally than pitch black (<code className="font-mono text-[12px]">#000000</code>).
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    2. Maintain Clothing-to-Backdrop Contrast (Edge-Case Note)
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Avoid picking a background HEX code that matches the subject&apos;s jacket or shirt, and note that CutColor replaces backgrounds with solid colors only—not custom photo backdrops or multi-stop gradients.
                  </p>
                </div>
              </div>
            </div>

            {/* Key H2 #3: Export as PNG or JPG */}
            <div className="space-y-4">
              <h2 className="text-[22px] sm:text-[26px] font-headline font-bold text-[#111827]">
                Export as PNG or JPG
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                Once you have selected a solid preset or custom HEX color, CutColor gives you two full-resolution export options with zero watermarks:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    When to Export Solid-Color JPG
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Choose <strong>Download JPG</strong> when you want a compact 24-bit file (encoded at 92% JPEG quality) ready for immediate upload to LinkedIn, company directories, resumes, or web profiles.
                  </p>
                </div>

                <div className="p-5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-1.5">
                  <div className="font-semibold text-[#111827] text-[15px]">
                    When to Export PNG (Solid or Transparent)
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    Choose <strong>Download PNG</strong> for lossless pixel edges around text or graphics, or switch to the Transparent swatch first if you need to{' '}
                    <a
                      href="/how-to-make-a-background-transparent"
                      className="text-[#4F46E5] hover:underline font-medium"
                    >
                      make a photo background transparent
                    </a>{' '}
                    for custom backdrop layering in Figma or Canva.
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Mapped AEO & GEO Questions (Plain text in prerendered HTML, 40-60 words each) */}
            <div className="pt-8 border-t border-[#E5E7EB] space-y-6">
              <div>
                <h2 className="text-[20px] sm:text-[22px] font-headline font-bold text-[#111827] mb-1">
                  Background Color Replacement Questions
                </h2>
                <p className="text-[14px] text-[#4B5563]">
                  Direct answers about changing background colors online, custom HEX codes, headshot shades, and solid-color limits.
                </p>
              </div>

              <div className="space-y-4 text-[14px]">
                {CHANGE_BG_COLOR_QUESTIONS.map((item, idx) => (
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
                    Upload your photo now and test 17 solid presets or any custom HEX shade →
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
                    Pure #FFFFFF product photography workflow and edge checks →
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
                    Export a 32-bit RGBA alpha PNG when you need a see-through cutout →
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
                <p className="text-[13px] text-[#4B5563] mt-0.5">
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
