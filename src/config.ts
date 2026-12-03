/**
 * CutColor Application & SEO Configuration
 * Single source of truth for production origin, branding, contact configuration, and tool constraints.
 */

export const SITE_ORIGIN = 'https://cutcolor.vercel.app';
export const SITE_NAME = 'CutColor';

export const CONFIG = {
  // Single source of truth for canonical domain and brand identity
  SITE_NAME,
  SITE_ORIGIN,
  SITE_URL: `${SITE_ORIGIN}/`,
  OG_IMAGE_URL: `${SITE_ORIGIN}/assets/aistudio/ChatGPT_Image_Oct_20__2026__02_43_40_PM_30899a20.png`,

  // Official public repository and issue tracker
  GITHUB_REPO_URL: 'https://github.com/Trend-House-webs/cutcolor',
  GITHUB_ISSUES_URL: 'https://github.com/Trend-House-webs/cutcolor/issues',

  // Configurable feedback form submission endpoint (Formspree, Web3Forms, or Vercel API route)
  FEEDBACK_ENDPOINT:
    (typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env
        ?.VITE_FEEDBACK_ENDPOINT) ||
    '',

  // Maximum image upload size in megabytes
  MAX_UPLOAD_SIZE_MB: 10,
  get MAX_UPLOAD_SIZE_BYTES() {
    return this.MAX_UPLOAD_SIZE_MB * 1024 * 1024;
  },

  // Allowed MIME types
  ALLOWED_MIME_TYPES: ['image/jpeg', 'image/png', 'image/webp'] as const,

  // Allowed file extensions
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp'] as const,

  // Default JPEG export quality
  JPEG_EXPORT_QUALITY: 0.92,

  // Model settings
  MODEL_NAME: 'isnet_fp16' as const, // Client-side ONNX model
};

/**
 * Single source of truth for per-route publication and last-modification dates.
 * Shared between scripts/prerender.ts (Article JSON-LD) and sitemap.xml generation.
 * Only routes modified on 2026-12-03 carry dateModified: '2026-12-03'.
 */
export interface RouteDateMeta {
  datePublished: string;
  dateModified: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export const ROUTE_DATES: Record<string, RouteDateMeta> = {
  '/': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-03',
    changefreq: 'weekly',
    priority: '1.0',
  },
  '/how-it-works': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-02',
    changefreq: 'monthly',
    priority: '0.9',
  },
  '/how-to-make-a-background-transparent': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-03',
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/white-background-for-product-photos': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-03',
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/change-photo-background-color': {
    datePublished: '2026-11-15',
    dateModified: '2026-12-03',
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/about': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-02',
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/contact': {
    datePublished: '2026-12-02',
    dateModified: '2026-12-03',
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/privacy': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-02',
    changefreq: 'monthly',
    priority: '0.5',
  },
  '/terms': {
    datePublished: '2026-10-20',
    dateModified: '2026-12-02',
    changefreq: 'monthly',
    priority: '0.5',
  },
};

