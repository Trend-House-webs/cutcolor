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
    question: 'Is CutColor really a free background remover with no watermark?',
    answer:
      'Yes. You can cut out images, make transparent PNGs, and change background colors online for free without creating an account or getting watermarks on downloads.',
  },
  {
    question: 'How do I change a photo background color to white online?',
    answer:
      'Upload your photo, wait for the automatic cutout, select pure white (#FFFFFF) from the background options, and download the updated image as a solid-color JPG or PNG.',
  },
  {
    question: 'Are my images uploaded to a remote server?',
    answer:
      'No. CutColor processes your image locally in your browser memory using WebAssembly (ONNX Runtime Web) and HTML5 2D Canvas. Your personal photos are never uploaded to or stored on a remote server.',
  },
  {
    question: 'Can I use CutColor for e-commerce product shots and passport photo backgrounds?',
    answer:
      'Yes, you can quickly apply a solid white (#FFFFFF), light blue, neutral gray, or custom color background for product visuals, profile pictures (DPs), and ID drafts. Note that CutColor does not automatically crop or certify official marketplace or government passport dimensions.',
  },
  {
    question: 'What image formats does CutColor support?',
    answer:
      'You can upload standard JPG, PNG, and WebP files (up to 10 MB) and download clean 32-bit transparent PNGs or solid-color background PNG and 24-bit JPG images at full original resolution.',
  },
  {
    question: 'Can I select a custom HEX background color?',
    answer:
      'Yes. In addition to 17 curated solid color presets (including White, Black, Light Gray, Navy, Blue, Green, Yellow, and Beige), you can enter any custom 6-digit HEX code (#RRGGBB) or use the native color picker.',
  },
  {
    question: 'Does CutColor generate AI background scenes or support batch editing?',
    answer:
      'No. CutColor is built specifically for single-image background removal, transparent PNG cutouts, and solid-color background replacement. It does not generate synthetic AI background scenes and does not support bulk/batch multi-image uploads.',
  },
];

