import type { Metadata } from 'next';
import Link from 'next/link';
import { DefinitionList, LimitList, Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { BatchResizeTool } from '@/components/tools/BatchResizeTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'batch-image-resizer';

export const metadata: Metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Resize up to 50 images with one setting',
  'Fit in a box, set a width, or scale by percentage',
  'Keep each file’s format or convert them all',
  'Per-file results with sizes and dimensions',
  'Download finished files together in a ZIP',
];

const FAQ: FaqItem[] = [
  {
    q: 'How many images can I resize at once?',
    a: 'Fifty per batch. The cap is deliberate: every image has to be decoded into memory, and a browser tab that runs out of it is killed by the browser. Drop more than fifty and the tool says how many were left out so you can run a second batch.',
  },
  {
    q: 'Can I resize a mix of portrait and landscape photos together?',
    a: 'Yes, and “Fit in box” is the mode for it. Each image is scaled until it fits inside the width and height you give, keeping its own shape — a portrait ends up tall and narrow inside the box, a landscape short and wide, and neither is stretched or cropped.',
  },
  {
    q: 'Will it enlarge images that are already small?',
    a: 'Not with “Never enlarge” on, which is the default in box mode. Files already smaller than the box are re-saved at their own size instead of being blown up, because enlarging adds no detail — it only adds blur and bytes.',
  },
  {
    q: 'Can I convert the formats while resizing?',
    a: '“Keep each” writes every file back in the format it arrived in, which is the default. Choose a specific format instead and the whole batch is written that way — useful for turning a mixed folder of PNG and JPG into WebP in one pass.',
  },
  {
    q: 'What happens if one file fails?',
    a: 'That row is marked with the reason and the queue carries on. A corrupt file or an unreadable format does not stop the other forty-nine, and the ZIP contains everything that succeeded.',
  },
  {
    q: 'Are the images uploaded for batch processing?',
    a: 'No. The queue runs in this tab, one file at a time, and the ZIP is assembled in the page as well. Nothing leaves the device at any point, which is why the batch size is limited by your own memory rather than by an upload quota.',
  },
];

export default function BatchImageResizerPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={<BatchResizeTool />}
      features={FEATURES}
      faq={FAQ}
      relatedIntro="The single-image version of this tool, and the other two batch pages."
    >
      <Section id="overview" eyebrow="Overview" title="Will portraits and landscapes end up the same shape?">
        <p>Fit inside keeps each photo’s proportions. In a 600 × 600 box, a 1200 × 800 landscape becomes 600 × 400, and an 800 × 1200 portrait becomes 400 × 600. Both fit the maximum without stretching.</p>
        <p>For a precise adjustment to one photo, use the <Link href="/image-resizer/">single image resizer</Link>. For a limit in bytes per photo, use the <Link href="/batch-image-compressor/">batch compressor</Link>.</p>
      </Section>

      <Section id="example" eyebrow="Tested example" title="Two formats, one bounding box">
        <p>A test run used an 800 × 1280 JPG and PNG with a 640 × 640 box. Both files in the downloaded ZIP measured 400 × 640. The full height fit the box, so the width stayed below the maximum.</p>
        <p><Link href="/batch-image-compressor/">Apply a separate file size limit to each image.</Link></p>
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="How the queue runs">
        <Steps
          items={[
            {
              title: 'Drop up to fifty images',
              detail:
                'Each file becomes a row in the queue. Duplicates of a file already in the list are ignored, and anything over the cap is reported rather than silently dropped.',
            },
            {
              title: 'Pick the resize rule',
              detail:
                'Fit in box, set width, or percentage. The same rule applies to every file in the batch.',
            },
            {
              title: 'Choose the output format',
              detail:
                '“Keep each” preserves the incoming formats. Pick one format instead and everything is written that way, with a shared quality setting for the lossy formats.',
            },
            {
              title: 'Run the queue',
              detail:
                'Files are processed one at a time — decoding several large photos at once is the fastest way to have the browser kill the tab. Progress, sizes and dimensions update as each finishes, and you can stop part-way.',
            },
            {
              title: 'Download',
              detail:
                'Download the ZIP and check the number of finished files against your list. Failed files are excluded.',
            },
          ]}
        />
      </Section>

      <Section id="settings" eyebrow="Settings" title="The three modes and what they do to a mixed batch">
        <DefinitionList
          items={[
            {
              term: 'Fit in box',
              detail:
                'Give a maximum width and height; each image is scaled to fit inside both, keeping its own aspect ratio. The safest mode for mixed orientations. Defaults to 1600 × 1600.',
            },
            {
              term: 'Never enlarge',
              detail:
                'On by default in box mode. Images already smaller than the box keep their own size instead of being upscaled.',
            },
            {
              term: 'Set width',
              detail:
                'Every file gets exactly this width and the height follows its own ratio. Good for a uniform column of images; be aware that tall images will end up much taller than wide ones, which the tool warns about.',
            },
            {
              term: 'Percentage',
              detail:
                'Scales each image by the same proportion, whatever its starting size. 50 percent halves each side, so the pixel count drops to a quarter.',
            },
            {
              term: 'Output format',
              detail:
                '“Keep each” or one specific format for the whole batch. Formats are only offered after the browser proves it can encode them.',
            },
            {
              term: 'Quality',
              detail:
                'Applied to every lossy file in the batch; default 82. Hidden when the output is PNG, which is lossless.',
            },
          ]}
        />
      </Section>

      <Section id="formats" eyebrow="Formats and limits" title="Honest limits of batching in a browser">
        <LimitList
          items={[
            'Fifty files per batch. Every decoded image needs width × height × 4 bytes of memory, so the cap protects the tab from being killed mid-run.',
            'One file at a time. Sequential processing is slower than parallel but far more reliable on phones and older laptops.',
            'One setting for the whole batch. Files needing individual treatment belong in the single-image resizer.',
            'Metadata is not carried across. Every output is written fresh, without EXIF, GPS or colour profile.',
            'Writing a batch of photographs as PNG makes the total larger, not smaller. The tool warns when PNG is selected.',
            'Individual images beyond roughly 100 megapixels are refused; that row reports the reason and the rest of the queue continues.',
          ]}
        />
      </Section>
    </ToolPage>
  );
}
