import React, { useState } from 'react';
import { SAMPLE_IMAGES } from '../data/samples';
import { ImageData } from '../types';

interface HeroSectionProps {
  onSelectSample: (sample: ImageData) => void;
  onFileUpload: (file: File) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectSample,
  onFileUpload,
  fileInputRef,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onFileUpload(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      onFileUpload(file);
    }
  };

  const handleSampleClick = (sample: ImageData) => {
    setActiveSampleId(sample.id);
    onSelectSample(sample);
  };

  return (
    <section
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 md:py-20 bg-white border-b border-[#E5E7EB]"
      id="hero"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Copy Anchor — Locked min-height to prevent vertical shift */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10 min-h-[152px] sm:min-h-[168px]">
          <p className="text-[12px] font-mono text-[#4B5563] font-medium tracking-wide mb-3">
            Browser-Based Background Remover · Local In-Memory Processing · No Upload Queue
          </p>

          <h1 className="text-[32px] sm:text-[44px] md:text-[50px] font-headline font-extrabold text-[#111827] tracking-tight leading-[1.15] mb-4 text-balance">
            Free Online Background Remover &amp;{' '}
            <span className="text-[#4F46E5]">Solid Color Changer</span>
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
            Remove an image background directly in your browser using client-side WebAssembly—no server photo uploads, no signup, and no watermark. Download a 32-bit{' '}
            <a
              href="/how-to-make-a-background-transparent"
              className="text-[#4F46E5] hover:underline font-medium"
            >
              transparent PNG
            </a>
            , apply a{' '}
            <a
              href="/white-background-for-product-photos"
              className="text-[#4F46E5] hover:underline font-medium"
            >
              white background for product photos
            </a>
            , or{' '}
            <a
              href="/change-photo-background-color"
              className="text-[#4F46E5] hover:underline font-medium"
            >
              change a photo background color
            </a>{' '}
            to any custom HEX shade (<a href="/how-it-works" className="text-[#4F46E5] hover:underline font-medium">see how it works</a>).
          </p>
        </div>

        {/* Prominent Upload Card Area — Locked min-height for zero above-the-fold CLS */}
        <div className="max-w-3xl mx-auto min-h-[390px] sm:min-h-[430px]" id="upload-card">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-4 sm:p-8 md:p-10 transition-all duration-200">
            {/* Dropzone */}
            <div
              onDragEnter={handleDragEnter}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 sm:p-10 md:p-12 min-h-[264px] sm:min-h-[304px] flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer group focus-within:ring-2 focus-within:ring-[#4F46E5] ${
                isDragOver
                  ? 'border-[#4F46E5] bg-indigo-50/40 scale-[1.01]'
                  : 'border-[#CBD5E1] hover:border-[#4F46E5] bg-[#F9FAFB] hover:bg-[#F3F4F6]'
              }`}
              id="drop-zone"
            >
              <input
                ref={fileInputRef}
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
                id="file-input"
                type="file"
                aria-label="Upload image file"
                onChange={handleFileChange}
              />

              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-indigo-50 group-hover:bg-indigo-100 text-[#4F46E5] mx-auto flex items-center justify-center mb-3 sm:mb-4 transition-colors duration-200 shadow-xs shrink-0">
                <svg
                  aria-hidden="true"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" x2="12" y1="3" y2="15" />
                </svg>
              </div>

              <h2 className="font-headline font-semibold text-[18px] sm:text-[20px] text-[#111827] mb-1">
                Upload Your Image to Remove Background
              </h2>

              <p className="text-[13px] sm:text-[14px] text-[#4B5563] mb-5 sm:mb-6">
                Drag and drop your photo here, or click to browse from your device
              </p>

              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="inline-flex items-center gap-2 bg-[#4F46E5] hover:bg-[#4338CA] active:bg-[#3730A3] text-white text-[13px] sm:text-[14px] font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-xs transition-all duration-150 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer whitespace-nowrap"
              >
                <svg
                  aria-hidden="true"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                <span>Choose Image</span>
              </button>

              {/* Supported Input & Output Formats Metadata */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-5 sm:mt-6 text-[12px] text-[#4B5563]">
                <span><strong>Input:</strong> JPG, PNG, WebP (Max 10 MB)</span>
                <span aria-hidden="true">·</span>
                <span><strong>Output:</strong> Transparent PNG, Solid Color PNG/JPG</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#4F46E5] font-medium">No Signup or Watermark</span>
              </div>
            </div>

            {/* Browser Security Tag */}
            <div className="mt-4 pt-3.5 border-t border-[#E5E7EB] flex items-center justify-center gap-2 text-[12px] text-[#6B7280] text-center">
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#10B981"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              </svg>
              <span>Free browser-based background remover — images are processed locally in your browser memory via WebAssembly.</span>
            </div>
          </div>

          {/* Sample Photos Row */}
          <div className="mt-6 min-h-[46px] flex flex-col sm:flex-row items-center justify-between gap-3 px-1">
            <span className="text-[12px] uppercase font-semibold text-[#6B7280] tracking-wider text-center sm:text-left">
              Or test with a sample photo:
            </span>

            <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap justify-center">
              {SAMPLE_IMAGES.map(sample => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSampleClick(sample)}
                  aria-label={`Test background removal with ${sample.category || sample.name}`}
                  className={`group flex items-center gap-2.5 px-3 py-1.5 rounded-xl border bg-white hover:border-[#4F46E5] hover:shadow-xs active:scale-95 transition-all duration-150 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer ${
                    activeSampleId === sample.id
                      ? 'border-[#4F46E5] ring-2 ring-[#4F46E5]/25 bg-indigo-50/20'
                      : 'border-[#E5E7EB]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg overflow-hidden bg-[#F3F4F6] shrink-0 border border-[#E5E7EB]">
                    <img
                      src={sample.thumbnailUrl || sample.originalUrl}
                      alt=""
                      aria-hidden="true"
                      width={32}
                      height={32}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[12px] sm:text-[13px] font-medium text-[#111827] group-hover:text-[#4F46E5] transition-colors">
                    {sample.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
