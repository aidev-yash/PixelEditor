import Link from 'next/link';
import { Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { DimensionsTool } from '@/components/tools/DimensionsTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'image-dimensions-checker';
export const metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Check width, height, megapixels and aspect ratio',
  'Check exact dimensions, file format and a strict KB limit for each file',
  'Compare photos and copy a table of measurements',
  'Estimate print dimensions at 72, 150 or 300 DPI',
];

const FAQ: FaqItem[] = [
  {
    q: 'How do I check image resolution online?',
    a: 'Choose a file and read Dimensions. The first number is the width in pixels and the second is the height. The original file stays on your device.',
  },
  {
    q: 'How can I compare multiple photos?',
    a: 'Choose several files. Select a row to inspect one picture, or use Copy all details to paste the measurements into a spreadsheet.',
  },
  {
    q: 'Why does a file showing 100 KB miss a 100 KB limit?',
    a: 'File managers can round the displayed size. Under 100 KB means at most 99,999 bytes here. A form that accepts up to and including 100,000 bytes may also accept a file exactly at the limit.',
  },
  {
    q: 'Can the checker tell me the original DPI?',
    a: 'The density selector calculates possible print sizes. It does not read or change the density stored by the camera or editor.',
  },
  {
    q: 'Why does the format differ from the filename?',
    a: 'Renaming a file can leave the contents unchanged. The checker looks at the file header when it recognises the format. Convert the file if the receiving site requires a different format.',
  },
  {
    q: 'Will this tell me whether my photo is sharp?',
    a: 'Pixel counts alone cannot show whether the camera was in focus. View the photo at full size to check faces or small text.',
  },
];

export default function ImageDimensionsCheckerPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={<DimensionsTool />}
      features={FEATURES}
      faq={FAQ}
      relatedIntro="Use the measurements to choose the next step."
    >
      <Section id="overview" eyebrow="Reading the results" title="What size is this image in pixels, KB and inches?">
        <p>A form asking for 400 × 640 pixels needs a particular width and height. A limit of 100 KB applies to the saved file. Your photo can pass one check and fail the other.</p>
        <p>To change the width or height, <Link href="/image-resizer/">resize the image in pixels</Link>. To make the file smaller, <Link href="/image-compressor/">reduce the file size in KB</Link>.</p>
      </Section>
      <Section id="how-it-works" eyebrow="Quick steps" title="How to check a photo before submitting it">
        <Steps items={[
          { title: 'Choose the original file.', detail: 'A screenshot measures the screen capture. Select the actual photo you plan to send.' },
          { title: 'Open Check form requirements.', detail: 'Enter only the exact width, height, file limit or format you need. Leave the other fields blank. Each row shows what needs to change.' },
          { title: 'Verify your download.', detail: 'Select the original and the saved copy together. Compare their dimensions and byte counts, then copy the results if you need a record.' },
        ]} />
      </Section>
      <Section id="example" eyebrow="Worked example" title="An 800 × 1280 photo for a 400 × 640 form">
        <p>The original contains 1,024,000 pixels, about one megapixel. Both sizes have a 5:8 ratio. Choosing 50% in the resizer gives exactly 400 × 640 without cropping. It leaves one quarter of the original pixel count.</p>
        <figure className="my-5 max-w-[728px]">
          {/* The static export serves the 9.6 KB screenshot directly, like the site logo. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/compare-photo-dimensions.png" width={728} height={111} loading="lazy" decoding="async"
            className="h-auto w-full border border-rule"
            alt="Checker comparison of Original.jpg at 800 × 1280 and Export.jpg at 400 × 640. Both have a 5:8 ratio." />
          <figcaption className="mt-2 text-sm text-ink-muted">The first row shows the original illustration (29,443 bytes). Only the second row, the 6,781-byte export, matches the required dimensions.</figcaption>
        </figure>
        <p>If the form also requires <Link href="/compress-image-to-100kb/">a file under 100 KB</Link>, check the saved size. Halving the width and height does not guarantee a specific number of bytes.</p>
      </Section>
      <Section id="settings" eyebrow="Print size" title="How large can I print this image?">
        <p>Divide each pixel dimension by the chosen pixels per inch. At 300 pixels per inch, a 3000 × 2400 photo prints at 10 × 8 inches. The 72, 150 and 300 DPI options let you compare print sizes without changing the file.</p>
        <p>For a <Link href="/4-6-photo-size/">4 × 6 print</Link> at 300 pixels per inch, use 1200 × 1800 pixels. For other paper sizes, <Link href="/dpi-calculator/">calculate print resolution</Link> from the paper dimensions and pixel count. The estimate leaves the file’s DPI tag unchanged.</p>
      </Section>
      <Section id="formats" eyebrow="Common problems" title="When an image looks the wrong shape">
        <p>Check the aspect ratio. A 4:3 photo will lose part of the picture if you fill a square frame. <Link href="/image-cropper/">Choose the crop yourself</Link> to keep your subject in view.</p>
      </Section>
    </ToolPage>
  );
}
