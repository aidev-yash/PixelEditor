import type { Metadata } from 'next';
import Link from 'next/link';
import { DefinitionList, LimitList, Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { BatchConvertTool } from '@/components/tools/BatchConvertTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'batch-image-converter';

export const metadata: Metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Convert up to 50 images to one format at once',
  'JPG, PNG and WebP, plus AVIF where the browser supports it',
  'Lossless WebP option and a background colour for JPG output',
  'Flags files that came out larger than the original',
  'Download finished files together in a ZIP',
];

const FAQ: FaqItem[] = [
  {
    q: 'Can I convert a folder with mixed formats?',
    a: 'Yes — that is what this page is for. Drop JPG, PNG and WebP files together and every one of them is written out as the single format you choose. The incoming formats do not need to match each other.',
  },
  {
    q: 'Which formats can I convert to?',
    a: 'JPG and PNG always. WebP and AVIF appear only after this browser has proved it can encode them, by writing a tiny test image and checking the result. That is why AVIF shows up in some browsers and not others — the option is never offered on a promise.',
  },
  {
    q: 'What happens to transparency?',
    a: 'PNG, WebP and AVIF keep it. JPG cannot, so when JPG is the target every transparent pixel in the batch is filled with the background colour you pick, and the tool says so before you run.',
  },
  {
    q: 'Why did some files come out larger?',
    a: 'Usually because a compressed photograph was written to a lossless format — PNG, or WebP with lossless mode on. The tool counts those files and marks each row, so you know which ones to leave as they were.',
  },
  {
    q: 'What if some files are already in the target format?',
    a: 'They are still processed, and their downloads get a “-converted” suffix so they cannot be confused with your originals. The tool tells you how many are in that position, because re-encoding a file into its own format never improves it.',
  },
  {
    q: 'Are the files uploaded to be converted?',
    a: 'No. Every conversion runs in this tab, one file at a time, and the ZIP is built in the page. Nothing leaves the device.',
  },
];

export default function BatchImageConverterPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={<BatchConvertTool />}
      features={FEATURES}
      faq={FAQ}
      relatedIntro="The one-file conversion pages, and the other batch tools that share this queue."
    >
      <Section id="overview" eyebrow="Overview" title="Convert a mixed folder to one format">
        <p>Choose the images and one output format for the batch. Use JPG for photo-only destinations and PNG or WebP for transparent graphics. Inspect the finished rows before saving the ZIP.</p>
      </Section>

      <Section id="example" eyebrow="Tested example" title="Can I convert a JPG and PNG together?">
        <p>In a Chromium test, an 800 × 1280 JPG and PNG converted to two WebP files. The downloaded ZIP contained both at the original dimensions, one at 8,272 bytes and one at 7,942 bytes.</p>
        <p><Link href="/batch-image-resizer/">Resize a batch when the pixels need to change too.</Link></p>
        <p>If two output filenames match, the next name gets a suffix such as <code>-2</code>. Open the ZIP and check the names and backgrounds before sharing it. For one file, <Link href="/jpg-to-webp/">convert a JPG to WebP</Link> directly. To set a limit on each saved file, use the <Link href="/batch-image-compressor/">batch compressor</Link>.</p>
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="How the conversion runs">
        <Steps
          items={[
            {
              title: 'Drop up to fifty images',
              detail:
                'Mixed formats are expected. Each file becomes a row with its original size; duplicates are ignored and anything over the cap is reported.',
            },
            {
              title: 'Pick the target format',
              detail:
                'The browser is asked to encode a tiny test image in each candidate format first, so only formats it can genuinely write are listed.',
            },
            {
              title: 'Set quality, or not',
              detail:
                'Lossy targets get one quality slider for the whole batch, default 85. PNG and lossless WebP have no quality setting because nothing is discarded.',
            },
            {
              title: 'Run the queue',
              detail:
                'Files are converted one at a time so the tab does not run out of memory. Each row shows its finished size, and anything that grew is marked.',
            },
            {
              title: 'Download',
              detail:
                'Download the ZIP and check the number of finished files against your list. Failed files are excluded.',
            },
          ]}
        />
      </Section>

      <Section id="settings" eyebrow="Settings" title="The controls">
        <DefinitionList
          items={[
            {
              term: 'Output format',
              detail:
                'JPG, PNG, and WebP or AVIF where the browser proved it can encode them. WebP is the default because it suits the largest number of jobs.',
            },
            {
              term: 'Quality',
              detail:
                'One setting for every lossy file in the batch, default 85. 80 to 90 keeps photographs close to their originals.',
            },
            {
              term: 'Lossless WebP',
              detail:
                'Shown when WebP is the target. Keeps every pixel — right for screenshots and flat graphics, usually much larger for photographs.',
            },
            {
              term: 'Fill colour',
              detail:
                'Shown when JPG is the target. Transparent areas in PNG, WebP or AVIF sources are blended onto this colour, because JPG has no alpha channel.',
            },
            {
              term: 'Total before / after',
              detail:
                'Running byte totals across the finished files, so you can see whether the conversion actually saved anything.',
            },
            {
              term: 'Per-file remarks',
              detail:
                'A row is marked when its output is larger than the original, with both sizes shown.',
            },
          ]}
        />
      </Section>

      <Section id="formats" eyebrow="Formats and limits" title="What to watch for">
        <LimitList
          items={[
            'Fifty files per batch, because each decoded image occupies width × height × 4 bytes of memory in the tab.',
            'One format and one quality for the whole batch. Files needing individual treatment belong on the single conversion pages.',
            'Converting to JPG discards transparency permanently, filling it with the background colour.',
            'Converting a lossy image to PNG or lossless WebP makes it larger while adding no quality. Those rows are flagged.',
            'AVIF encodes slowly. A large batch to AVIF can take several minutes, and the option only appears where the browser supports it.',
            'Metadata is not carried across. Every output is a fresh file with no EXIF, GPS or colour profile.',
            'Animated GIF and WebP are converted as their first frame only; these are still-image tools.',
          ]}
        />
      </Section>
    </ToolPage>
  );
}
