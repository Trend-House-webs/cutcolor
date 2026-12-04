/**
 * Shared Editorial, Creator (E-E-A-T), Route Metadata, and Technical Transparency Configuration
 * Used across runtime pages, attribution banners, scripts/prerender.ts JSON-LD, and sitemap.xml.
 */

export const CREATOR_PROFILE = {
  name: 'Abdullah Tunio',
  role: 'Web Designer & Developer',
  bioSummary:
    'Independent Web Designer & Developer specializing in React, TypeScript, Vite, SEO-friendly web architecture, and privacy-first browser-based utilities.',
  linkedinUrl: 'https://www.linkedin.com/in/abdullah-tunio-dev',
  companionProject: {
    name: 'Tooleora',
    url: 'https://www.tooleora.online/',
    description:
      'A browser-based utility tools platform built with the same client-side privacy philosophy.',
  },
  projectRepoUrl: 'https://github.com/Trend-House-webs/cutcolor',
  projectIssuesUrl: 'https://github.com/Trend-House-webs/cutcolor/issues',
} as const;

export const TECHNICAL_SPECIFICATIONS = {
  libraryName: '@imgly/background-removal',
  libraryVersion: '1.7.0',
  libraryLicense: 'GNU Affero General Public License v3.0 (AGPL-3.0)',
  runtimeEngine: 'ONNX Runtime Web (SIMD-accelerated WebAssembly)',
  primaryModel: 'isnet_fp16',
  fallbackModel: 'isnet_quint8',
  inferenceGrid: '1024×1024 normalized tensor mapped back to full natural RGB resolution',
  firstRunDownloadSize: 'roughly 20–40 MB of on-device model assets (cached locally by the browser for repeat runs)',
  maxUploadSizeMb: 10,
  supportedInputFormats: 'JPG, JPEG, PNG, and WebP (up to 10 MB)',
  supportedOutputFormats: '32-bit RGBA transparent PNG, solid-color PNG, and 24-bit solid-color JPG (92% quality)',
  supportedBrowsers:
    'Modern desktop and mobile browsers supporting WebAssembly and HTML5 2D Canvas (Chrome, Edge, Firefox, Safari on macOS/Windows/Linux, iOS/iPadOS Safari, and Android Chrome).',
  exactPrivacyStatement:
    'CutColor processes the image in your browser and does not send it to an image-processing server. The browser still downloads website assets and the model files needed for the tool.',
} as const;

export interface EvaluationTestCategory {
  category: string;
  examples: string;
  outcome: 'Clean Pass' | 'Known Limitation';
  explanation: string;
}

export const CUTOUT_EVALUATION_METHOD: EvaluationTestCategory[] = [
  {
    category: 'High-Contrast Studio Products',
    examples: 'Wireless headphones, footwear, electronics, bottles, and hard-edged packaged goods against distinct backdrops.',
    outcome: 'Clean Pass',
    explanation:
      'Well-defined outer contours allow the 1024×1024 isnet_fp16 segmentation mask to separate the subject cleanly while keeping 100% of original foreground RGB pixels untouched.',
  },
  {
    category: 'Portraits with Clear Subject Separation',
    examples: 'Executive headshots, profile pictures, and upper-body portraits with distinct lighting between subject and wall.',
    outcome: 'Clean Pass',
    explanation:
      'Smooth alpha feathering (alpha values 8–248) preserves natural shoulder and hair transitions when composited onto white (#FFFFFF) or dark solid fills.',
  },
  {
    category: 'White-on-White & Low-Contrast Items',
    examples: 'White sneakers, ceramic mugs, or white apparel photographed against a white or very pale wall.',
    outcome: 'Known Limitation',
    explanation:
      'When foreground and background share near-identical luminance, the segmentation mask can bleed along the boundary. Shoot light products against a mid-gray or contrasting backdrop first.',
  },
  {
    category: 'Fine Stray Hair & Fur',
    examples: 'Individual flyaway hair strands, curly silhouettes against busy outdoor scenes, or pet fur.',
    outcome: 'Known Limitation',
    explanation:
      'Because inference executes on a normalized 1024×1024 grid, single-pixel strands can appear slightly softened or retain subtle ambient background tint against high-contrast HEX fills.',
  },
  {
    category: 'Semi-Transparent Glass & Fine Mesh',
    examples: 'Clear glassware, eyewear lenses, sheer fabrics, or perforated chair mesh.',
    outcome: 'Known Limitation',
    explanation:
      'While outer boundaries are segmented, pixels viewed through transparent glass still carry the original background RGB colors captured by the camera.',
  },
];

export interface EditorialRouteMeta {
  datePublished: string;
  dateModified: string;
  lastReviewedDisplay: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
  title: string;
  description: string;
}

export const EDITORIAL_ROUTES: Record<string, EditorialRouteMeta> = {
  '/': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-04',
    lastReviewedDisplay: 'December 4, 2026',
    changefreq: 'weekly',
    priority: '1.0',
    title: 'Free Background Remover Online | CutColor',
    description:
      'Remove an image background in your browser. Download a transparent PNG or choose a solid color—free, private, and no watermark.',
  },
  '/how-it-works': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-04',
    lastReviewedDisplay: 'December 4, 2026',
    changefreq: 'monthly',
    priority: '0.9',
    title: 'How CutColor Works — In-Browser Background Removal Pipeline | CutColor',
    description:
      'Explore how CutColor runs neural segmentation (isnet_fp16) in browser memory via WebAssembly with zero server photo uploads.',
  },
  '/how-to-make-a-background-transparent': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-04',
    lastReviewedDisplay: 'December 4, 2026',
    changefreq: 'monthly',
    priority: '0.8',
    title: 'Make a Photo Background Transparent | CutColor',
    description:
      'Remove an image background and export a transparent PNG. Learn how alpha works and how to check your downloaded file.',
  },
  '/white-background-for-product-photos': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-04',
    lastReviewedDisplay: 'December 4, 2026',
    changefreq: 'monthly',
    priority: '0.8',
    title: 'Add a White Background to Product Photos | CutColor',
    description:
      'Remove a product photo background, choose pure white (#FFFFFF), review the edges, and export your image.',
  },
  '/change-photo-background-color': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-04',
    lastReviewedDisplay: 'December 4, 2026',
    changefreq: 'monthly',
    priority: '0.8',
    title: 'Change Photo Background Color Online | CutColor',
    description:
      'Remove a photo background, choose from 17 solid colors or a custom HEX value, then export your image as PNG or JPG.',
  },
  '/about': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-04',
    lastReviewedDisplay: 'December 4, 2026',
    changefreq: 'monthly',
    priority: '0.7',
    title: 'About CutColor — Client-Side Background Removal Architecture',
    description:
      "Explore CutColor's client-side architecture, creator Abdullah Tunio, ONNX Runtime WebAssembly pipeline, and cutout evaluation test method.",
  },
  '/contact': {
    datePublished: '2026-12-02',
    dateModified: '2026-12-03',
    lastReviewedDisplay: 'December 3, 2026',
    changefreq: 'monthly',
    priority: '0.7',
    title: 'Contact & Feedback — CutColor Support & Bug Reports',
    description:
      'Submit feedback, feature ideas, edge-case reports, or bug notifications to the CutColor team.',
  },
  '/privacy': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-02',
    lastReviewedDisplay: 'December 2, 2026',
    changefreq: 'monthly',
    priority: '0.5',
    title: 'Privacy Policy — CutColor Local Processing & Cookie Disclosures',
    description:
      'Learn how CutColor processes images locally in browser memory via WebAssembly without uploading photos, and review Google AdSense cookie disclosures.',
  },
  '/terms': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-02',
    lastReviewedDisplay: 'December 2, 2026',
    changefreq: 'monthly',
    priority: '0.5',
    title: 'Terms of Use — CutColor Background Remover & Color Changer',
    description:
      "Terms of use, open-source AGPLv3 attribution, and acceptable use guidelines for CutColor's free client-side image editing application.",
  },
};
