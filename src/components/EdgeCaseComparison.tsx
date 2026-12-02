import React from 'react';

interface ComparisonSample {
  id: string;
  title: string;
  category: string;
  qualityTier: 'High Accuracy' | 'Moderate / Edge Case';
  originalUrl: string;
  cutoutUrl: string;
  solidBgHex: string;
  solidBgName: string;
  observation: string;
}

const COMPARISON_SAMPLES: ComparisonSample[] = [
  {
    id: 'product-hardware',
    title: 'Hard-Edged Product Photography',
    category: 'High-Contrast Studio Object',
    qualityTier: 'High Accuracy',
    originalUrl: '/assets/samples/headphones_original.jpg',
    cutoutUrl: '/assets/samples/headphones_transparent.png',
    solidBgHex: '#FFFFFF',
    solidBgName: 'White (#FFFFFF)',
    observation:
      'Defined physical edges and clear contrast between the product silhouette and background allow the in-browser model (isnet_fp16) to produce clean alpha boundaries.',
  },
  {
    id: 'executive-portrait',
    title: 'Studio & Office Headshot',
    category: 'Distinct Subject Separation',
    qualityTier: 'High Accuracy',
    originalUrl: '/assets/samples/male_portrait_headshot.jpg',
    cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    solidBgHex: '#1E3A8A',
    solidBgName: 'Navy (#1E3A8A)',
    observation:
      'Even lighting on shoulders and hair with depth separation from the background produces smooth alpha transitions (alpha values 8–248) suitable for solid backdrops.',
  },
  {
    id: 'textured-hair-portrait',
    title: 'Textured Hair & Complex Lighting',
    category: 'Edge-Case Evaluation',
    qualityTier: 'Moderate / Edge Case',
    originalUrl: '/assets/samples/casual_male_portrait.jpg',
    cutoutUrl: '/assets/samples/casual_male_cutout.png',
    solidBgHex: '#F3F4F6',
    solidBgName: 'Light Gray (#F3F4F6)',
    observation:
      'Fine outer hair strands and shadows sharing similar luminance with the original background can show slight edge softness when placed against high-contrast fills.',
  },
];

export const EdgeCaseComparison: React.FC = () => {
  return (
    <section
      className="py-16 md:py-20 bg-[#F9FAFB] border-b border-[#E5E7EB]"
      id="what-works-best"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="text-[12px] font-semibold text-[#4F46E5] uppercase tracking-wider">
            First-Hand Evidence &amp; Benchmarks
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-headline font-bold text-[#111827] mt-1.5 tracking-tight">
            Before &amp; After Showcase: What Works Best &amp; Known Limitations
          </h2>
          <p className="text-[15px] text-[#4B5563] mt-2 leading-relaxed">
            CutColor runs an open-source neural segmentation model (<code className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[13px] font-mono">isnet_fp16</code>) locally in your browser at a 1024×1024 inference grid and maps the resulting alpha mask back onto your full-resolution RGB pixels. Here is how real outputs perform across different subject types.
          </p>
        </div>

        {/* Before / After Visual Comparison Grid (Fixed 1200x896 aspect ratio to keep CLS at 0) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {COMPARISON_SAMPLES.map(sample => (
            <div
              key={sample.id}
              className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Card Header */}
                <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-headline font-semibold text-[15px] text-[#111827]">
                      {sample.title}
                    </h3>
                    <span className="text-[12px] text-[#6B7280]">{sample.category}</span>
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                      sample.qualityTier === 'High Accuracy'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {sample.qualityTier}
                  </span>
                </div>

                {/* Side-by-Side Before & After Visual Slots with explicit width/height */}
                <div className="grid grid-cols-2 border-b border-[#E5E7EB] bg-[#F9FAFB]">
                  <div className="relative border-r border-[#E5E7EB] p-2">
                    <div className="aspect-[1200/896] w-full overflow-hidden rounded-lg bg-[#F3F4F6]">
                      <img
                        src={sample.originalUrl}
                        alt={`${sample.title} — original input photo`}
                        width={600}
                        height={448}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="mt-1.5 block text-center text-[11px] font-medium text-[#6B7280]">
                      Before (Original)
                    </span>
                  </div>

                  <div className="relative p-2">
                    <div className="aspect-[1200/896] w-full overflow-hidden rounded-lg checkerboard-pattern-sm">
                      <img
                        src={sample.cutoutUrl}
                        alt={`${sample.title} — transparent PNG cutout`}
                        width={600}
                        height={448}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="mt-1.5 block text-center text-[11px] font-medium text-[#4F46E5]">
                      After (Alpha PNG)
                    </span>
                  </div>
                </div>
              </div>

              {/* Technical Observation */}
              <div className="p-4 text-[13px] text-[#4B5563] leading-relaxed bg-white">
                <p>{sample.observation}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Structured Comparison: What Works Cleanly vs. Challenging Edge Cases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What Works Best */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-xs space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-emerald-600">
                check_circle
              </span>
              <h3 className="font-headline font-bold text-[17px] text-[#111827]">
                What Works Cleanly
              </h3>
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#4B5563] list-disc pl-5 leading-relaxed">
              <li>
                <strong>High-Contrast Studio Products:</strong> Footwear, electronics, packaged goods, bottles, and hard-edged items photographed against distinct backgrounds.
              </li>
              <li>
                <strong>Portraits with Clear Foreground Separation:</strong> Headshots and upper-body portraits where lighting separates hair and shoulders from the wall or outdoor backdrop.
              </li>
              <li>
                <strong>Full Original RGB Fidelity:</strong> Because CutColor applies the alpha mask onto your untouched original RGB pixels, subject text, labels, and textures are not degraded or downscaled.
              </li>
            </ul>
          </div>

          {/* Known Limitations & Edge Cases */}
          <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-xs space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-amber-600">
                report_problem
              </span>
              <h3 className="font-headline font-bold text-[17px] text-[#111827]">
                Challenging Edge Cases &amp; Known Limitations
              </h3>
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#4B5563] list-disc pl-5 leading-relaxed">
              <li>
                <strong>Fine Stray Hair &amp; Fur:</strong> Individual flyaway hair strands or fuzzy pet fur against busy backgrounds may appear slightly softened due to the 1024×1024 inference mask resolution.
              </li>
              <li>
                <strong>Semi-Transparent Glass, Mesh &amp; Veils:</strong> Clear glassware, plastic bottles, sheer lace, or bicycle spokes can retain partial background tint behind translucent areas.
              </li>
              <li>
                <strong>Low-Contrast Boundaries:</strong> A white shirt against a white wall or dark hair against deep shadows shares pixel luminance, which can cause minor edge clipping.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
