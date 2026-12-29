import Link from 'next/link';
import { Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { CompressorTool } from '@/components/tools/CompressorTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'image-compressor';
export const metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Strict file size check using decimal KB',
  '20, 50, 100 and 200 KB presets and custom limits',
  'Optional dimension reduction and output format selection',
];

const FAQ: FaqItem[] = [
  {
    q: 'Should I use Target size or Quality?',
    a: 'Choose Target size for a strict upload limit. Choose Quality to compare detail and file size when there is no fixed cap. Check the smallest lettering and edges before saving.',
  },
  {
    q: 'Can I enter a limit that has no preset?',
    a: 'Enter a whole number from 5 to 20,000 KB in the target field. If the maximum is given in decimal MB, multiply it by 1,000. After choosing an image, open Extra for individual file checks and application examples.',
  },
  {
    q: 'Does compressing a photo change its width?',
    a: 'With dimension reduction on, the compressor may shrink the photo to meet a limit. Switch it off to preserve the original dimensions and check the result before downloading.',
  },
  {
    q: 'What happens if my image cannot fit?',
    a: 'Download stays disabled for that target. Try a different format, allow smaller dimensions or select another source image. Only raise the limit if your form permits it.',
  },
  {
    q: 'Why is there no quality slider for PNG?',
    a: 'The browser’s PNG encoder does not use the quality setting. Reducing dimensions or changing format can make the file smaller. Check transparency when switching formats.',
  },
];

export default function ImageCompressorPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={<CompressorTool />}
      features={FEATURES}
      faq={FAQ}
      relatedIntro="Check pixels, crop unwanted space or process several files."
    >
      <Section id="overview" eyebrow="Choose a limit" title="How small does your photo need to be?">
        <p>When a form gives a maximum in KB, choose <strong>Target size</strong>. The result must be smaller than that number. If you only want to reduce file size while keeping detail, try <strong>Quality</strong> and compare the previews.</p>
        <p>After choosing a photo, open <strong>Extra</strong> for a specific task. You can <Link href="/resize-image-to-20kb/">check a required width at 20 KB</Link>, <Link href="/compress-image-to-100kb/">check a 100 KB cap</Link> or <Link href="/500-kb-photo-size/">add up attachments under 500 KB</Link>.</p>
      </Section>
      <Section id="how-it-works" eyebrow="Quick steps" title="Compress an image for a form">
        <Steps items={[
          { title: 'Choose the file.', detail: 'Select the photo you intend to submit. If the form specifies a format, choose it under More options.' },
          { title: 'Set the limit.', detail: 'Tap 20, 50, 100 or 200 KB, or enter a whole number from 5 to 20,000 KB. Turn off dimension reduction if the form requires exact pixels.' },
          { title: 'Check the result.', detail: 'Read the byte count and dimensions, compare the image with the original and download when it fits.' },
        ]} />
      </Section>
      <Section id="example" eyebrow="Tested example" title="One JPG under 20 KB, 30 KB and 50 KB">
        <p>We started with a 640 × 480 test pattern saved as a 219,829-byte JPG. With resizing allowed, Chromium produced these downloads.</p>
        <p><strong>20 KB</strong> gave 19,746 bytes at 262 × 197 pixels. For <strong>30 KB</strong>, we typed 30 in the custom field and got 29,944 bytes at 328 × 246. At <strong>50 KB</strong> the result was 49,807 bytes at 512 × 384.</p>
        <p>All three files met their byte limits. None kept the required 640 × 480 pixels. To check both rules, compare the original and download in the <Link href="/image-dimensions-checker/">image resolution checker</Link>.</p>
        <details className="mt-5 border-y border-rule py-3">
          <summary className="cursor-pointer font-semibold">How often did compression change the dimensions?</summary>
          <p>We tried the same 80 JPGs at four limits with resizing allowed. All 320 exports fit. At 20 KB, 55 of 80 images lost pixels. At 50 KB, 40 did. At 100 KB and 200 KB, only the 20 document samples needed smaller dimensions.</p>
          <p>In 31 runs, the original already fit and the export was larger. Check the original first. A smaller byte count alone cannot tell you whether a signature is readable.</p>
          <p className="text-sm text-ink-muted">Tested in Chromium 151.0.7922.34 with four <a href="https://scikit-image.org/docs/stable/api/skimage.data.html" rel="noreferrer">scikit-image sample photos</a> at five JPEG settings each, plus 20 simulated signatures, 20 screen layouts and 20 documents. Results vary by file and browser.</p>
          <p><a href="/compression-benchmark.csv" download>Download all 320 results with dimensions and bytes (CSV)</a></p>
        </details>
      </Section>
      <Section id="settings" eyebrow="Dimensions" title="How do I keep the required dimensions under a KB limit?">
        <p>Use the <Link href="/image-resizer/">image resizer</Link> first when the original dimensions are wrong. Then open the saved copy here and turn off <strong>Reduce dimensions if needed</strong>. Download is unavailable if those pixels and the chosen format cannot meet your limit.</p>
      </Section>
      <Section id="formats" eyebrow="Troubleshooting" title="When the result looks blurry or gets bigger">
        <p>Try a larger limit if permitted or <Link href="/image-cropper/">crop unused space</Link> before compressing. JPG suits many photos. For small text or transparency, compare PNG or WebP if accepted. JPG replaces transparency with white.</p>
        <p>An already compressed photo can grow after saving again. Keep the original when it meets the requirements. Animated files produce a still image. For several files, use the <Link href="/batch-image-compressor/">batch compressor</Link>.</p>
      </Section>
    </ToolPage>
  );
}
