import React from 'react';
import { SvgIcon } from './SvgIcon';

interface ComparisonSample {
  id: string;
  title: string;
  category: string;
  qualityTier: 'High Accuracy' | 'Edge-Case Review';
  originalUrl: string;
  cutoutUrl: string;
  beforeAlt: string;
  afterAlt: string;
  afterBgStyle?: React.CSSProperties;
  afterLabel: string;
  observation: string;
}

const HEADPHONES_ORIGINAL_ASSET = '/assets/samples/product_headphones.jpg';
const HEADPHONES_CUTOUT_ASSET = '/assets/samples/headphones_transparent.png';

const COMPARISON_SAMPLES: ComparisonSample[] = [
  {
    id: 'product-hardware',
    title: 'High-Contrast Product Cutout',
    category: 'Transparent PNG Maker Output',
    qualityTier: 'High Accuracy',
    originalUrl: '/assets/samples/product_headphones.jpg',
    cutoutUrl: '/assets/samples/headphones_transparent.png',
    beforeAlt: 'Original studio headphones product photo before background removal',
    afterAlt: 'Before and after free background remover cutout on a product photo',
    afterLabel: 'After (Transparent PNG)',
    observation:
      'Defined physical edges and clear contrast between the product silhouette and background allow the in-browser model (isnet_fp16) to produce clean 32-bit alpha boundaries.',
  },
  {
    id: 'white-bg-example',
    title: 'Pure White (#FFFFFF) Background Swap',
    category: 'White Background Replacement',
    qualityTier: 'High Accuracy',
    originalUrl: '/assets/samples/male_portrait_headshot.jpg',
    cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    beforeAlt: 'Original portrait photo before changing background to white',
    afterAlt: 'Change photo background color to white online example',
    afterBgStyle: { backgroundColor: '#FFFFFF' },
    afterLabel: 'After (White #FFFFFF)',
    observation:
      'Even lighting on shoulders and hair with depth separation from the background produces smooth alpha transitions (alpha values 8–248) when composited onto pure white (#FFFFFF).',
  },
  {
    id: 'custom-hex-portrait',
    title: 'Custom HEX Solid Color & Textured Hair',
    category: 'Solid Color & Edge-Case Evaluation',
    qualityTier: 'Edge-Case Review',
    originalUrl: '/assets/samples/casual_male_portrait.jpg',
    cutoutUrl: '/assets/samples/casual_male_cutout.png',
    beforeAlt: 'Original casual portrait with textured hair and complex lighting',
    afterAlt: 'Solid color background changer custom HEX portrait cutout',
    afterBgStyle: { backgroundColor: '#1E3A8A' },
    afterLabel: 'After (Navy #1E3A8A)',
    observation:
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
            Visual Cutout Comparisons
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-headline font-bold text-[#111827] tracking-tight text-balance">
            Examples and known limitations
          </h2>
          <p className="text-[15px] text-[#4B5563] mt-2 leading-relaxed">
            CutColor runs an open-source neural segmentation model (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">isnet_fp16</code>) locally in your browser at a 1024×1024 inference grid and maps the resulting alpha mask back onto your full-resolution RGB pixels. Inspect how real cutouts perform when you{' '}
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
              <div
                key={sample.id}
                className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden flex flex-col justify-between"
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
                        sample.qualityTier === 'High Accuracy'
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

                {/* Technical Observation */}
                <div className="p-4 text-[13px] text-[#4B5563] leading-relaxed bg-white">
                  <p>{sample.observation}</p>
                </div>
              </div>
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
                What Works Best
              </h3>
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#4B5563] list-disc pl-5 leading-relaxed">
              <li>
                <strong>High-Contrast Products:</strong> Footwear, electronics, packaged goods, bottles, and hard-edged objects photographed against distinct backgrounds.
              </li>
              <li>
                <strong>Portraits with Clear Subject-to-Background Separation:</strong> Headshots, profile pictures (DPs), and upper-body portraits where lighting separates hair and shoulders from the wall or backdrop.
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
                Known Limitations &amp; Difficult Edges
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
                <strong>Low-Contrast Boundaries:</strong> Backgrounds closely matching the subject color (such as a white shirt against a white wall or dark hair against dark shadows) may need manual review.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
