import React from 'react';
import { SvgIcon, SvgIconName } from './SvgIcon';

export const HowItWorksSection: React.FC = () => {
  const orderedSteps = [
    {
      num: '1',
      title: 'Upload Your Photo',
      description:
        'Drag and drop any JPG, PNG, or WebP image (up to 10 MB) into CutColor, or choose a built-in sample photo to test immediately.',
    },
    {
      num: '2',
      title: 'Automatic Subject Cutout',
      description:
        'CutColor runs directly in your browser via WebAssembly to separate the main subject from the original background without uploading your photo to a remote server.',
    },
    {
      num: '3',
      title: 'Pick Transparent or a Solid Background Color',
      description:
        'Keep your export as a 32-bit transparent PNG cutout, apply pure white (#FFFFFF), or select from 17 preset swatches and any custom HEX shade.',
    },
    {
      num: '4',
      title: 'Download Without Watermarks',
      description:
        'Export your finished image immediately as a transparent PNG or solid-color PNG/JPG at full original resolution with no account required.',
    },
  ];

  const features: { icon: SvgIconName; title: string; description: string }[] = [
    {
      icon: 'palette',
      title: '1-Click Background Remover & Color Changer',
      description:
        'Remove messy backgrounds and test pure white (#FFFFFF), studio blue, neutral gray, or custom brand HEX colors in one seamless workflow.',
    },
    {
      icon: 'grid_view',
      title: 'Transparent PNG Maker (No Watermark)',
      description:
        'Export clean 32-bit RGBA PNG cutouts at full original pixel dimensions without paywalls, forced signups, or embedded watermarks.',
    },
    {
      icon: 'memory',
      title: 'Browser-Based Local Processing',
      description:
        'Your photos are decoded and segmented locally inside your browser memory using ONNX Runtime WebAssembly and HTML5 Canvas without server upload queues.',
    },
    {
      icon: 'photo_library',
      title: 'Built for Everyday Use Cases',
      description:
        'Ideal for single e-commerce product listings, profile pictures (DPs), social media graphics, YouTube thumbnails, and quick ID/passport background previews.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E5E7EB]" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 space-y-20">
        {/* Section 1: H2 How to Remove a Photo Background (Ordered <ol> list) */}
        <div>
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-semibold text-[#4F46E5] tracking-wide mb-1.5">
              4-Step Workflow
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-headline font-bold text-[#111827] tracking-tight text-balance">
              How to Remove a Photo Background
            </h2>
            <p className="text-[15px] text-[#4B5563] mt-2 leading-relaxed">
              Isolate your subject in browser memory,{' '}
              <a
                href="/how-to-make-a-background-transparent"
                className="text-[#4F46E5] hover:underline font-medium"
              >
                make a photo background transparent
              </a>
              , or{' '}
              <a
                href="/change-photo-background-color"
                className="text-[#4F46E5] hover:underline font-medium"
              >
                change a photo background to a solid color
              </a>{' '}
              in four steps—no desktop software or account required.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 m-0">
            {orderedSteps.map(step => (
              <li
                key={step.num}
                className="bg-[#F9FAFB] p-6 rounded-2xl border border-[#E5E7EB] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4F46E5] font-headline font-bold text-[15px] tabular-nums">
                      {step.num}
                    </span>
                    <span className="text-[12px] text-[#4B5563] font-medium">
                      Step {step.num} of 4
                    </span>
                  </div>
                  <h3 className="font-headline font-semibold text-[17px] text-[#111827] mb-2">
                    {step.num}. {step.title}
                  </h3>
                  <p className="text-[14px] text-[#4B5563] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Section 2: H2 Download a Transparent PNG or Choose a Solid Color */}
        <div className="pt-12 border-t border-[#E5E7EB]">
          <div className="max-w-3xl mb-10">
            <p className="text-[12px] font-semibold text-[#4F46E5] tracking-wide mb-1.5">
              Core Capabilities
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-headline font-bold text-[#111827] tracking-tight text-balance">
              Download a Transparent PNG or Choose a Solid Color
            </h2>
            <p className="text-[15px] text-[#4B5563] mt-2 leading-relaxed">
              Export 32-bit RGBA{' '}
              <a
                href="/how-to-make-a-background-transparent"
                className="text-[#4F46E5] hover:underline font-medium"
              >
                transparent PNG downloads
              </a>
              ,{' '}
              <a
                href="/white-background-for-product-photos"
                className="text-[#4F46E5] hover:underline font-medium"
              >
                add a pure white background to product photos
              </a>
              , or test 17 solid presets and custom HEX colors with{' '}
              <a
                href="/how-it-works"
                className="text-[#4F46E5] hover:underline font-medium"
              >
                in-browser WebAssembly processing
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#4F46E5] shrink-0">
                  <SvgIcon name={feat.icon} size={22} />
                </div>
                <div>
                  <h3 className="font-headline font-semibold text-[18px] text-[#111827] mb-1.5">
                    {feat.title}
                  </h3>
                  <p className="text-[14px] text-[#4B5563] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
