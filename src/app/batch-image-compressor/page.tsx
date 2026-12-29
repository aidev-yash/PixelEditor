import Link from 'next/link';
import { Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { BatchCompressTool } from '@/components/tools/BatchCompressTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'batch-image-compressor';
export const metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Up to 50 files per run',
  'Separate size check for each file',
  'Download successful results as a ZIP',
];

const FAQ: FaqItem[] = [
  {
    q: 'Does the KB limit apply to the entire ZIP?',
    a: 'The limit applies separately to every image. A ZIP contains the successful results plus its own file information. Check the archive size separately if the entire upload has a cap.',
  },
  {
    q: 'What happens to a file that exceeds the limit?',
    a: 'Its row shows Failed and the measured byte count. The ZIP excludes it. The remaining files continue processing.',
  },
  {
    q: 'Why do two files end up with different dimensions?',
    a: 'When reduction is allowed, each file is tested independently. Detailed photos may need smaller dimensions than simple graphics. Turn reduction off to preserve the original dimensions.',
  },
  {
    q: 'Can I compress more than 50 photos?',
    a: 'Process up to 50 at a time. Download the ZIP, clear the list and start the next group. On a phone, use smaller groups if memory is limited.',
  },
];

export default function BatchImageCompressorPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={<BatchCompressTool />}
      features={FEATURES}
      faq={FAQ}
      relatedIntro="Prepare a consistent set of files before submitting it."
    >
      <Section id="overview" eyebrow="Per-file limits" title="Compress several photos under one limit">
        <p>Choose <strong>Target size</strong> for a maximum per file. Use <strong>Quality</strong> for the same encoder setting across a folder when file sizes can vary. For just one photo, the <Link href="/image-compressor/">single image compressor</Link> lets you compare previews.</p>
      </Section>
      <Section id="how-it-works" eyebrow="Quick steps" title="Check the batch before you download">
        <Steps items={[
          { title: 'Select your images.', detail: 'Choose up to 50. Add files to the list or remove any you do not want.' },
          { title: 'Set the size and format.', detail: 'Choose a preset or enter the limit in KB. Turn off dimension reduction if the original pixels must stay unchanged.' },
          { title: 'Run the batch.', detail: 'Review failed rows and compare the number of finished files with the number selected. Download the ZIP before changing settings.' },
        ]} />
      </Section>
      <Section id="example" eyebrow="Tested example" title="Why are there fewer files in my ZIP?">
        <p>With a 12 KB limit and dimension reduction off, a small test JPG finished at 918 bytes. A detailed PNG still needed 753,229 bytes. The PNG row showed a failure, and opening the ZIP confirmed that only the JPG was included.</p>
      </Section>
      <Section id="settings" eyebrow="Settings" title="When a file fails the size check">
        <p>If the format is flexible, try WebP or JPG for a photo. Keep JPG’s white background in mind when changing a transparent PNG. To change the pixel dimensions first, use the <Link href="/batch-image-resizer/">batch resizer</Link>.</p>
        <p>Extract the ZIP and select the saved files together in the <Link href="/image-dimensions-checker/">image dimensions checker</Link>. Enter any required width, height and per-file limit once. For a shared limit, check the total size of the files you will actually send.</p>
      </Section>
      <Section id="formats" eyebrow="Limits" title="Why some batches take longer">
        <p>Target size may require several attempts per file. Files run in sequence to limit memory use. Fewer files per group can help on older phones. Download the finished copies before closing the tab.</p>
      </Section>
    </ToolPage>
  );
}
