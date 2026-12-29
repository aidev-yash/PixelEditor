import Link from 'next/link';
import { Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { ResizerTool } from '@/components/tools/ResizerTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'image-resizer';
export const metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Resize by exact pixel dimensions or percentage',
  'Fit within maximum dimensions without enlarging',
  'Lock the aspect ratio and preview the result',
];

const FAQ: FaqItem[] = [
  {
    q: 'Why does changing the width also change the height?',
    a: 'Lock aspect ratio links the two dimensions to keep the photo in proportion. To fill a different shape without stretching the subject, crop to that shape first.',
  },
  {
    q: 'Why is Download unavailable after I select a photo?',
    a: 'The resizer starts with the original dimensions. Enter a new size or change an output setting to create a new file. If the original already fits, you can keep it.',
  },
  {
    q: 'Why can a smaller image take up more space?',
    a: 'File size depends on the format, quality and picture detail. A high quality JPG or a PNG can use more bytes even after reducing the dimensions.',
  },
  {
    q: 'Can I preserve transparency?',
    a: 'Use PNG, or WebP where supported. Transparent areas become white when you choose JPG here.',
  },
  {
    q: 'Will enlarging a picture restore missing detail?',
    a: 'No. Enlarging creates more pixels but cannot recover detail that the original did not capture.',
  },
];

export default function ImageResizerPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={<ResizerTool />}
      features={FEATURES}
      faq={FAQ}
      relatedIntro="Crop first if the shape is wrong. Check the file size after resizing."
    >
      <Section id="overview" eyebrow="Choose a size" title="Pixels, percentage or a KB limit?">
        <p>Use <strong>Exact size</strong> for a required width or height. Choose <strong>Fit inside</strong> for a maximum box, or <strong>Percent</strong> to scale both sides together. If the form only mentions KB, open the <Link href="/image-compressor/">image compressor</Link>.</p>
      </Section>
      <Section id="how-it-works" eyebrow="How to resize" title="Set a width and keep the photo in proportion">
        <Steps items={[
          { title: 'Choose a photo.', detail: 'Check the original dimensions below the preview.' },
          { title: 'Enter the width in pixels.', detail: 'Keep Lock aspect ratio on so the height updates automatically. Open Customize for common widths, output format and quality.' },
          { title: 'Review and download.', detail: 'Compare Original and Result on your phone. Check the new dimensions and file size before saving.' },
        ]} />
      </Section>
      <Section id="example" eyebrow="Tested example" title="Resize 800 × 1280 to 400 × 640">
        <p>On a portrait test image, setting the width to 400 with the ratio locked produced a 400 × 640 JPG. The Percent option at 50 gave the same dimensions. For a 400 × 400 square, <Link href="/image-cropper/">crop to 1:1</Link> first so the subject keeps its shape.</p>
      </Section>
      <Section id="settings" eyebrow="Fit inside" title="Why is one side smaller than the box?">
        <p>A 4000 × 3000 photo fitted inside 1200 × 1200 becomes 1200 × 900. The longer side reaches the limit first. Leave Never enlarge on to avoid scaling up a smaller file.</p>
        <p>For a mix of portraits and landscapes, <Link href="/batch-image-resizer/">resize multiple photos</Link> inside the same box.</p>
      </Section>
      <Section id="formats" eyebrow="File limits" title="When a form also requires a small file">
        <p>Compare the original and the download in the <Link href="/image-dimensions-checker/">resolution checker</Link>. Enter your form’s exact width, height and KB limit. If only the byte count fails, use the <Link href="/image-compressor/">image compressor</Link> with dimension reduction off. For a strict <Link href="/compress-image-to-100kb/">100 KB limit</Link>, the largest file that fits is 99,999 bytes.</p>
        <p>Very large files can exhaust a phone’s memory. Try a smaller output if the browser cannot create the file. Animated inputs produce a still image.</p>
      </Section>
    </ToolPage>
  );
}
