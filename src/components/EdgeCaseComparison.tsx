import React from 'react';
import { SvgIcon } from './SvgIcon';

interface ComparisonSample {
  id: string;
  title: string;
  category: string;
  qualityTier: 'Clean Pass' | 'Edge-Case Review';
  originalUrl: string;
  cutoutUrl: string;
  beforeAlt: string;
  afterAlt: string;
  afterBgStyle?: React.CSSProperties;
  afterLabel: string;
  figcaption: string;
}

const HEADPHONES_ORIGINAL_ASSET = '/assets/samples/product_headphones.jpg';
const HEADPHONES_CUTOUT_ASSET = '/assets/samples/headphones_transparent.png';

const COMPARISON_SAMPLES: ComparisonSample[] = [
  {
    id: 'product-hardware',
    title: 'High-Contrast Product Cutout',
    category: 'Transparent PNG Maker Output',
    qualityTier: 'Clean Pass',
    originalUrl: '/assets/samples/product_headphones.jpg',
    cutoutUrl: '/assets/samples/headphones_transparent.png',
    beforeAlt: 'Original studio headphones product photo before background removal',
    afterAlt: 'Studio headphones cutout exported as a 32-bit transparent PNG on checkerboard',
    afterLabel: 'After (Transparent PNG)',
    figcaption:
      'Defined physical edges and clear contrast between the product silhouette and background allow the in-browser model (isnet_fp16) to produce clean 32-bit alpha boundaries.',
  },
  {
    id: 'white-bg-example',
    title: 'Pure White (#FFFFFF) Background Swap',
    category: 'White Background Replacement',
    qualityTier: 'Clean Pass',
    originalUrl: '/assets/samples/male_portrait_headshot.jpg',
    cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    beforeAlt: 'Original executive portrait photo before changing background to white',
    afterAlt: 'Executive portrait cutout composited over a pure white (#FFFFFF) solid background',
    afterBgStyle: { backgroundColor: '#FFFFFF' },
    afterLabel: 'After (White #FFFFFF)',
    figcaption:
      'Even lighting on shoulders and hair with depth separation from the background produces smooth alpha transitions (alpha values 8–248) when composited onto pure white (#FFFFFF).',
  },
  {
    id: 'custom-hex-portrait',
    title: 'Custom HEX Solid Color & Textured Hair',
    category: 'Solid Color & Edge-Case Evaluation',
    qualityTier: 'Edge-Case Review',
    originalUrl: '/assets/samples/casual_male_portrait.jpg',
    cutoutUrl: '/assets/samples/casual_male_cutout.png',
    beforeAlt: 'Original casual portrait with textured hair and complex background lighting',
    afterAlt: 'Casual portrait with textured hair composited over a navy (#1E3A8A) solid HEX background',
    afterBgStyle: { backgroundColor: '#1E3A8A' },
    afterLabel: 'After (Navy #1E3A8A)',
    figcaption:
      'Fine outer hair strands and shadows sharing similar luminance with the original background can show slight edge softness when placed against high-contrast custom HEX fills.',
  },
];

export const EdgeCaseComparison: React.FC = () => {
  return (
    <section
      className="py-16 md:py-20 bg-[#F9FAFB] border-b border-[#E5E7EB]"
      id="real-results-and-limitations"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-[12px] font-semibold text-[#4F46E5] tracking-wide mb-1.5">
            Visual Cutout Comparisons &amp; Test Method
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-headline font-bold text-[#111827] tracking-tight text-balance">
            What Works Best—and Where Cutouts Can Be Difficult
          </h2>
          <p className="text-[15px] text-[#4B5563] mt-2 leading-relaxed">
            CutColor runs an open-source neural segmentation model (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">isnet_fp16</code> via <code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">@imgly/background-removal</code>) locally in your browser at a 1024×1024 inference grid and maps the resulting alpha mask back onto your full-resolution RGB pixels. Inspect how real cutouts perform when you{' '}
            <a href="/how-to-make-a-background-transparent" className="text-[#4F46E5] hover:underline font-medium">
              make a photo background transparent
            </a>
            ,{' '}
            <a href="/white-background-for-product-photos" className="text-[#4F46E5] hover:underline font-medium">
              add a white background to product photos
            </a>
            , or{' '}
            <a href="/change-photo-background-color" className="text-[#4F46E5] hover:underline font-medium">
              change a photo background color online
            </a>
            .
          </p>
        </div>

        {/* Before / After Visual Comparison Grid (Fixed 1200x896 aspect ratio to keep CLS at 0) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {COMPARISON_SAMPLES.map(sample => {
            const beforeSrc = sample.originalUrl || HEADPHONES_ORIGINAL_ASSET;
            const afterSrc = sample.cutoutUrl || HEADPHONES_CUTOUT_ASSET;

            return (
              <figure
                key={sample.id}
                className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden flex flex-col justify-between m-0"
              >
                <div>
                  {/* Card Header */}
                  <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-headline font-semibold text-[15px] text-[#111827]">
                        {sample.title}
                      </h3>
                      <span className="text-[12px] text-[#4B5563]">{sample.category}</span>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-md shrink-0 ${
                        sample.qualityTier === 'Clean Pass'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {sample.qualityTier}
                    </span>
                  </div>

                  {/* Side-by-Side Before & After Visual Slots with explicit width/height and valid non-empty src */}
                  <div className="grid grid-cols-2 border-b border-[#E5E7EB] bg-[#F9FAFB]">
                    <div className="relative border-r border-[#E5E7EB] p-2">
                      <div className="aspect-[1200/896] w-full overflow-hidden rounded-lg bg-[#F3F4F6]">
                        <img
                          src={beforeSrc}
                          alt={sample.beforeAlt}
                          width={600}
                          height={448}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <span className="mt-1.5 block text-center text-[11px] font-medium text-[#4B5563]">
                        Before (Original)
                      </span>
                    </div>

                    <div className="relative p-2">
                      <div
                        className={`aspect-[1200/896] w-full overflow-hidden rounded-lg border border-[#E5E7EB]/60 ${
                          sample.afterBgStyle ? '' : 'checkerboard-pattern-sm'
                        }`}
                        style={sample.afterBgStyle}
                      >
                        <img
                          src={afterSrc}
                          alt={sample.afterAlt}
                          width={600}
                          height={448}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <span className="mt-1.5 block text-center text-[11px] font-medium text-[#4F46E5]">
                        {sample.afterLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Technical Observation (<figcaption>) */}
                <figcaption className="p-4 text-[13px] text-[#4B5563] leading-relaxed bg-white">
                  {sample.figcaption}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Structured Comparison: What Works Best vs. Known Limitations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What Works Best */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] space-y-3">
            <div className="flex items-center gap-2.5">
              <SvgIcon name="check_circle" size={20} className="text-emerald-600" />
              <h3 className="font-headline font-bold text-[17px] text-[#111827]">
                What Works Best (Clean Pass Categories)
              </h3>
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#4B5563] list-disc pl-5 leading-relaxed">
              <li>
                <strong>High-Contrast Studio Products:</strong> Footwear, electronics, packaged goods, bottles, and hard-edged objects photographed against distinct backgrounds.
              </li>
              <li>
                <strong>Portraits with Clear Subject Separation:</strong> Headshots, profile pictures, and upper-body portraits where lighting clearly separates hair and shoulders from the wall or backdrop.
              </li>
              <li>
                <strong>Full Original RGB Fidelity:</strong> Because CutColor applies the alpha mask onto your untouched original RGB pixels, subject text, labels, and textures are never downscaled or altered.
              </li>
            </ul>
          </div>

          {/* Known Limitations */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] space-y-3">
            <div className="flex items-center gap-2.5">
              <SvgIcon name="report_problem" size={20} className="text-amber-600" />
              <h3 className="font-headline font-bold text-[17px] text-[#111827]">
                Where Cutouts Can Be Difficult (Edge-Case Limits)
              </h3>
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#4B5563] list-disc pl-5 leading-relaxed">
              <li>
                <strong>Single-Image Workflow Only:</strong> CutColor processes one photo at a time in your browser—no bulk/batch editing, no automatic marketplace cropping, and no synthetic drop shadows.
              </li>
              <li>
                <strong>Fine Stray Hair &amp; Semi-Transparent Glass:</strong> Individual flyaway hair strands, fuzzy fur, clear glassware, or sheer mesh may retain minor background tint or softness due to the 1024×1024 inference grid.
              </li>
              <li>
                <strong>White-on-White &amp; Low-Contrast Boundaries:</strong> Backgrounds closely matching the subject color (such as a white product against a white wall or dark hair against dark shadows) can show edge bleed.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
