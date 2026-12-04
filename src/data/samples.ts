import { ColorPreset, ImageData } from '../types';

export const DEFAULT_EDITOR_IMAGE: ImageData = {
  id: 'sample-product',
  name: 'product-headphones.jpg',
  sizeStr: '1.2 MB',
  dimensionsStr: '1200×896',
  cutoutUrl: '/assets/samples/headphones_transparent.png',
  originalUrl: '/assets/samples/headphones_original.jpg',
  category: 'Product',
  description: 'Studio product shot of premium wireless headphones.',
};

export const NEUTRAL_ID_SAMPLE: ImageData = {
  id: 'sample-id-portrait',
  name: 'neutral-id-portrait.jpg',
  sizeStr: '1.3 MB',
  dimensionsStr: '1200×896',
  cutoutUrl: '/assets/samples/neutral_id_cutout.png',
  originalUrl: '/assets/samples/neutral_id_portrait.jpg',
  category: 'ID and Document',
  description: 'Clean neutral portrait photo with centered framing for document purposes.',
};

export const SAMPLE_IMAGES: ImageData[] = [
  {
    id: 'sample-male-portrait',
    name: 'male-portrait.jpg',
    sizeStr: '1.4 MB',
    dimensionsStr: '1200×896',
    cutoutUrl: '/assets/samples/male_portrait_cutout.png',
    originalUrl: '/assets/samples/male_portrait_headshot.jpg',
    thumbnailUrl: '/assets/samples/male_portrait_thumb.jpg',
    category: 'Male Portrait',
    description: 'Professional executive male headshot for resumes and corporate profiles.',
  },
  {
    id: 'sample-product',
    name: 'product-headphones.jpg',
    sizeStr: '1.2 MB',
    dimensionsStr: '1200×896',
    cutoutUrl: '/assets/samples/headphones_transparent.png',
    originalUrl: '/assets/samples/headphones_original.jpg',
    thumbnailUrl: '/assets/samples/headphones_thumb.jpg',
    category: 'Product',
    description: 'Clean studio e-commerce photograph of wireless over-ear headphones.',
  },
  {
    id: 'sample-casual-male',
    name: 'casual-male-portrait.jpg',
    sizeStr: '1.8 MB',
    dimensionsStr: '1200×896',
    cutoutUrl: '/assets/samples/casual_male_cutout.png',
    originalUrl: '/assets/samples/casual_male_portrait.jpg',
    thumbnailUrl: '/assets/samples/casual_male_thumb.jpg',
    category: 'Casual Male Portrait',
    description: 'Modern casual male portrait suited for social media profiles and content creators.',
  },
];

export const COLOR_PRESETS: ColorPreset[] = [
  { name: 'Transparent', value: 'transparent' },
  { name: 'White', value: '#FFFFFF', textHex: 'FFFFFF' },
  { name: 'Black', value: '#000000', textHex: '000000' },
  { name: 'Light Gray', value: '#F3F4F6', textHex: 'F3F4F6' },
  { name: 'Gray', value: '#808080', textHex: '808080' },
  { name: 'Dark Gray', value: '#374151', textHex: '374151' },
  { name: 'Red', value: '#EF4444', textHex: 'EF4444' },
  { name: 'Blue', value: '#2563EB', textHex: '2563EB' },
  { name: 'Light Blue', value: '#87CEEB', textHex: '87CEEB' },
  { name: 'Navy', value: '#1E3A8A', textHex: '1E3A8A' },
  { name: 'Green', value: '#22C55E', textHex: '22C55E' },
  { name: 'Yellow', value: '#FACC15', textHex: 'FACC15' },
  { name: 'Orange', value: '#F97316', textHex: 'F97316' },
  { name: 'Pink', value: '#EC4899', textHex: 'EC4899' },
  { name: 'Purple', value: '#8B5CF6', textHex: '8B5CF6' },
  { name: 'Beige', value: '#F5F5DC', textHex: 'F5F5DC' },
  { name: 'Brown', value: '#8B5E3C', textHex: '8B5E3C' },
];

export const FAQ_ITEMS = [
  {
    question: 'How can I remove a background from a photo online?',
    answer:
      'Upload a JPG, PNG, or WebP photo up to 10 MB into the CutColor dropzone above. The in-browser segmentation model automatically isolates the foreground subject from the backdrop in a few seconds, letting you download a transparent PNG or apply a solid background color right in your browser tab.',
  },
  {
    question: 'How do I remove an image background for free?',
    answer:
      'Drop your image into CutColor to remove the background at no cost. All processing happens locally on your device using WebAssembly, which means there are no credit limits, paid subscriptions, or required account signups to export full-resolution transparent PNG or solid-color JPG files.',
  },
  {
    question: 'Can I remove a photo background without Photoshop?',
    answer:
      'Yes. CutColor runs automatic subject segmentation directly in modern desktop and mobile web browsers without installing Photoshop or desktop software. It handles the initial cutout and solid color fill automatically, though complex images with fine flyaway hair or low-contrast edges may still benefit from manual desktop retouching.',
  },
  {
    question: 'Does CutColor upload my photo to a server?',
    answer:
      'No. CutColor processes the image in your browser and does not send it to an image-processing server. The browser still downloads website assets and the model files needed for the tool. Your source photo and exported cutout remain in local browser memory during your session.',
  },
  {
    question: 'Which image format keeps a transparent background?',
    answer:
      'Only the 32-bit PNG format preserves a transparent alpha channel in CutColor exports. If you download your cutout as a JPG, the transparent area is automatically filled with solid white (#FFFFFF) or your selected swatch because the JPEG specification only supports 24-bit opaque RGB pixels.',
  },
  {
    question: 'Can I download a background cutout without a watermark?',
    answer:
      'Yes. Every image you export from CutColor—whether as a 32-bit transparent PNG or a 24-bit solid-color JPG—downloads at your original source pixel dimensions with zero watermarks, branding overlays, or artificial resolution caps, and without requiring an email login.',
  },
];


