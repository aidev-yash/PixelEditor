/**
 * Tool registry. The header switcher, the
 * related-tool links, the homepage grid and every page's <title>/description
 * are all generated from this list, so a route can never drift out of sync
 * with its navigation or its canonical URL.
 */

export type ToolCategory =
  | 'Resize & crop'
  | 'Compress'
  | 'Convert'
  | 'Privacy & metadata'
  | 'Inspect'
  | 'Batch';

export interface ToolMeta {
  /** Route segment, also used as the React key and the related-tool reference. */
  slug: string;
  /** Short label used in the switcher, breadcrumbs and related-tool cards. */
  name: string;
  /** Visible <h1> on the tool's page. */
  h1: string;
  /** Unique <title>. */
  title: string;
  /** Unique meta description. */
  description: string;
  /** One sentence printed directly under the h1. */
  deck: string;
  /** One line used on cards and in the switcher menu. */
  blurb: string;
  category: ToolCategory;
  /** Slugs of contextually related tools, ordered by usefulness. */
  related: string[];
}

export const TOOLS: ToolMeta[] = [
  {
    slug: 'image-resizer',
    name: 'Image resizer',
    h1: 'Resize Images by Pixels or Percentage',
    title: 'Image Resizer: Resize by Pixels or Percent | PixelEditor',
    description: 'Set a photo’s width and height or scale it by a percentage. Lock the aspect ratio to avoid stretching, or fit your image inside a box.',
    deck: 'Enter a width or height in pixels, fit a photo inside a box or resize by percentage.',
    blurb: 'Change width and height in pixels or scale by percentage.',
    category: 'Resize & crop',
    related: ['image-cropper', 'batch-image-resizer', 'image-dimensions-checker', 'image-compressor'],
  },
  {
    slug: 'image-cropper',
    name: 'Image cropper',
    h1: 'Crop an Image by Pixels or Aspect Ratio',
    title: 'Crop Image Online by Pixels or Aspect Ratio | PixelEditor',
    description: 'Drag a crop frame or type exact pixel coordinates. Make a square, choose an aspect ratio and check the resulting dimensions before downloading.',
    deck: 'Drag the crop frame or type exact values. Both paths give the same pixel-accurate result.',
    blurb: 'Drag-to-crop with ratio presets and exact numeric entry.',
    category: 'Resize & crop',
    related: ['image-resizer', 'rotate-flip-image', 'image-dimensions-checker', 'image-compressor'],
  },
  {
    slug: 'rotate-flip-image',
    name: 'Rotate & flip',
    h1: 'Rotate or Flip an Image',
    title: 'Flip Image & Rotate Photo Online | PixelEditor',
    description: 'Mirror a photo left to right, flip it vertically or rotate it in 90° steps. Preview the result and check which way the text reads before saving.',
    deck: 'Rotate in 90° steps and mirror either axis. The change is baked into the pixels, not just an orientation tag.',
    blurb: 'Quarter-turn rotation and mirroring, applied to the actual pixels.',
    category: 'Resize & crop',
    related: ['image-cropper', 'image-resizer', 'exif-remover', 'image-dimensions-checker'],
  },
  {
    slug: 'image-compressor',
    name: 'Image compressor',
    h1: 'Image Compressor for KB Limits',
    title: 'Image Compressor: Compress to Custom KB | PixelEditor',
    description: 'Compress a photo to a custom KB limit or adjust image quality. Compare the original, check the saved bytes and keep pixel dimensions fixed when needed.',
    deck: 'Choose 20, 50, 100 or 200 KB, or enter your own limit. Check the result before you download.',
    blurb: 'Reduce file size for a form or choose the image quality yourself.',
    category: 'Compress',
    related: ['batch-image-compressor', 'jpg-to-webp', 'image-resizer', 'png-to-jpg'],
  },
  {
    slug: 'jpg-to-png',
    name: 'JPG to PNG',
    h1: 'JPG to PNG Converter',
    title: 'JPG to PNG Converter Online | PixelEditor',
    description: 'Convert a JPG or JPEG to PNG on your device. Compare file sizes and see why switching formats cannot restore lost detail or remove a background.',
    deck: 'Re-encode a JPG as a lossless PNG. Useful when a tool or form will not accept JPEG.',
    blurb: 'JPEG in, lossless PNG out — no upload, no signup.',
    category: 'Convert',
    related: ['png-to-jpg', 'jpg-to-webp', 'png-to-webp', 'batch-image-converter'],
  },
  {
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    h1: 'PNG to JPG Converter',
    title: 'PNG to JPG Converter Online | PixelEditor',
    description: 'Turn a PNG into a JPG and choose the colour behind transparent areas. Adjust quality and compare file sizes before saving the JPEG.',
    deck: 'Pick a quality level and a background colour for transparent pixels, then download the JPG.',
    blurb: 'PNG to JPG with a quality slider and a background colour for transparency.',
    category: 'Convert',
    related: ['jpg-to-png', 'image-compressor', 'png-to-webp', 'batch-image-converter'],
  },
  {
    slug: 'jpg-to-webp',
    name: 'JPG to WebP',
    h1: 'JPG to WebP Converter',
    title: 'JPG to WebP Converter: Compare File Size | PixelEditor',
    description: 'Convert a JPEG to WebP and compare the result with your original. Adjust quality and check fine edges before choosing which file to keep.',
    deck: 'WebP usually lands smaller than JPEG at the same visual quality. Compare both before you download.',
    blurb: 'JPEG to WebP with a live size comparison against the original.',
    category: 'Convert',
    related: ['webp-to-jpg', 'png-to-webp', 'image-compressor', 'batch-image-converter'],
  },
  {
    slug: 'png-to-webp',
    name: 'PNG to WebP',
    h1: 'PNG to WebP Converter',
    title: 'PNG to WebP Converter with Transparency | PixelEditor',
    description: 'Convert a transparent PNG to WebP. Compare quality options, inspect text and edges and check whether the new file saves space.',
    deck: 'Lossless or lossy, with the alpha channel preserved either way.',
    blurb: 'PNG to WebP in lossless or lossy mode, transparency kept.',
    category: 'Convert',
    related: ['jpg-to-webp', 'webp-to-jpg', 'png-to-jpg', 'batch-image-converter'],
  },
  {
    slug: 'webp-to-jpg',
    name: 'WebP to JPG',
    h1: 'WebP to JPG Converter',
    title: 'WebP to JPG Converter Online | PixelEditor',
    description: 'Save a WebP image as a JPG for software that requires JPEG. Choose a background for transparent areas and check the download size.',
    deck: 'For the forms, printers and older apps that still refuse WebP.',
    blurb: 'WebP to JPG for software that will not open WebP.',
    category: 'Convert',
    related: ['jpg-to-webp', 'png-to-webp', 'png-to-jpg', 'batch-image-converter'],
  },
  {
    slug: 'image-dimensions-checker',
    name: 'Dimensions checker',
    h1: 'Image Resolution & Dimensions Checker',
    title: 'Check Image Dimensions & Resolution Online | PixelEditor',
    description: 'Check width, height, file size, megapixels and aspect ratio for one or more photos. Estimate print size at a chosen density without uploading the images.',
    deck: 'Choose a photo to check its width, height, megapixels and file size. Your photo stays on your device.',
    blurb: 'Check resolution in pixels, file size and aspect ratio. Estimate print size.',
    category: 'Inspect',
    related: ['image-resizer', 'image-cropper', 'exif-remover', 'image-compressor'],
  },
  {
    slug: 'exif-remover',
    name: 'EXIF remover',
    h1: 'Remove EXIF and GPS Metadata',
    title: 'Image Metadata Remover: Delete EXIF & GPS | PixelEditor',
    description: 'Inspect photo metadata, remove location tags and verify the cleaned copy. See which formats can keep the original compressed image data.',
    deck: 'See exactly what the file is carrying, then remove it without touching a single pixel.',
    blurb: 'Inspect GPS, camera and timestamp tags, then strip them losslessly.',
    category: 'Privacy & metadata',
    related: ['image-dimensions-checker', 'image-compressor', 'image-resizer', 'rotate-flip-image'],
  },
  {
    slug: 'batch-image-resizer',
    name: 'Batch resizer',
    h1: 'Batch Image Resizer',
    title: 'Bulk Image Resizer: Resize Multiple Photos | PixelEditor',
    description: 'Resize several photos by percentage or fit them within the same bounds. Check each output size and download the finished images together in a ZIP.',
    deck: 'One setting, many files, one ZIP at the end — and none of them leave the browser.',
    blurb: 'Resize a whole folder of images at once and download a ZIP.',
    category: 'Batch',
    related: ['image-resizer', 'batch-image-compressor', 'batch-image-converter', 'image-cropper'],
  },
  {
    slug: 'batch-image-compressor',
    name: 'Batch compressor',
    h1: 'Batch Image Compressor',
    title: 'Batch Image Compressor Online with KB Limit | PixelEditor',
    description: 'Compress multiple photos to a limit per image. Review failed files and download successful results together in a ZIP.',
    deck: 'Shared quality or a per-file KB target, with a running total of what you saved.',
    blurb: 'Bulk compression with a per-file KB target and a ZIP download.',
    category: 'Batch',
    related: ['image-compressor', 'batch-image-resizer', 'batch-image-converter', 'jpg-to-webp'],
  },
  {
    slug: 'batch-image-converter',
    name: 'Batch converter',
    h1: 'Batch Image Converter',
    title: 'Batch Image Converter: JPG, PNG & WebP | PixelEditor',
    description: 'Convert a mix of images to one output format. Review file names and results before downloading the converted files in a ZIP.',
    deck: 'Mixed input formats in, one consistent output format out, packed into a ZIP.',
    blurb: 'Convert mixed formats to one target format, then download a ZIP.',
    category: 'Batch',
    related: ['batch-image-compressor', 'batch-image-resizer', 'jpg-to-png', 'webp-to-jpg'],
  },
];

// Presets use the same engine without inflating the 14-tool directory.
export const HUNDRED_KB: ToolMeta = {
  slug: 'compress-image-to-100kb',
  name: 'Compress to 100 KB',
  h1: 'Compress Image to 100KB',
  title: 'Compress Image to 100KB Online | PixelEditor',
  description: 'Prepare a photo under 100,000 bytes. Check the margin left, keep required dimensions when possible and see why a form might reject a small file.',
  deck: 'Check your photo against a strict 100,000-byte limit. Keep the original dimensions if your form requires them.',
  blurb: 'Prepare a photo for a form with a 100 KB limit.',
  category: 'Compress',
  related: ['image-compressor', 'image-dimensions-checker', 'image-resizer', 'image-cropper'],
};

export const CATEGORY_ORDER: ToolCategory[] = [
  'Resize & crop',
  'Compress',
  'Convert',
  'Privacy & metadata',
  'Inspect',
  'Batch',
];

export function toolHref(slug: string): string {
  return `/${slug}/`;
}

export function getTool(slug: string): ToolMeta {
  if (slug === HUNDRED_KB.slug) return HUNDRED_KB;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) {
    throw new Error(`Unknown tool slug: ${slug}`);
  }
  return tool;
}

export function getTools(slugs: string[]): ToolMeta[] {
  return slugs.map(getTool);
}

export function toolsByCategory(): { category: ToolCategory; tools: ToolMeta[] }[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    tools: TOOLS.filter((t) => t.category === category),
  })).filter((group) => group.tools.length > 0);
}

/** Static pages that belong in the sitemap alongside the tools. */
export const STATIC_PAGES = [
  { path: '/', priority: 1.0 },
  { path: '/about/', priority: 0.6 },
  { path: '/privacy/', priority: 0.4 },
  { path: '/terms/', priority: 0.3 },
  { path: '/cookies/', priority: 0.3 },
];
