import type { Metadata } from 'next';
import Link from 'next/link';
import { DefinitionList, LimitList, Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { ConvertTool } from '@/components/tools/ConvertTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'png-to-webp';

export const metadata: Metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Convert PNG to WebP in lossless or lossy mode',
  'Alpha channel preserved either way',
  'Quality slider for lossy mode',
  'Live size comparison against the original',
  'Runs in the browser with no upload',
];

const FAQ: FaqItem[] = [
  {
    q: 'Does WebP keep PNG transparency?',
    a: 'Yes, in both modes. Lossless WebP stores the alpha channel exactly; lossy WebP compresses the colour data but keeps transparency intact. This is the main reason to choose WebP over JPG when a PNG has a see-through background.',
  },
  {
    q: 'Which mode should I choose?',
    a: 'Try Lossless WebP for text, logos and diagrams. For a photo, compare a few quality settings and inspect the edges in the saved copy.',
  },
  {
    q: 'How much space will I save?',
    a: 'Compare the actual byte counts. A tiny icon or an optimised PNG may already be smaller than the WebP result.',
  },
  {
    q: 'Why is there a halo around the text?',
    a: 'Lossy compression can soften sharp colour transitions. Try the lossless setting and compare the two downloads at the same zoom.',
  },
  {
    q: 'Will semi-transparent pixels, like soft shadows, survive?',
    a: 'Yes. WebP alpha is eight bits per pixel, the same as PNG, so soft shadows, feathered edges and anti-aliased outlines keep their partial transparency.',
  },
  {
    q: 'Is the PNG uploaded to convert it?',
    a: 'No. The file is decoded and re-encoded as WebP inside this tab. No request carries the image, which you can confirm from the browser’s network panel while the tool runs.',
  },
];

export default function PngToWebpPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={
        <ConvertTool
          to="image/webp"
          sourceLabel="PNG"
          expectedSource={['image/png']}
        />
      }
      features={FEATURES}
      faq={FAQ}
      relatedIntro="The conversions on either side of this one, and the batch page that does it for a whole folder."
    >
      <Section id="overview" eyebrow="Overview" title="How can I check that the background stayed transparent?">
        <p>Preview the WebP over a light and a dark background in an editor. Inspect the corners and the soft edges of lettering. If the original PNG has a solid white background, converting it will keep that background.</p>
        <p>If you need a single solid background, <Link href="/png-to-jpg/">choose a colour and save as JPG</Link>. To process several graphics at once, use the <Link href="/batch-image-converter/">batch converter</Link>.</p>
      </Section>

      <Section id="example" eyebrow="Tested example" title="Compare a flat graphic">
        <p>In Chromium, the default settings turned a 10,225-byte PNG illustration into an 8,540-byte WebP with the same 800 × 1280 dimensions. Check both the size and the appearance of your own image.</p>
        <p><Link href="/image-dimensions-checker/">Check the dimensions and format of the saved file.</Link></p>
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="What happens to the PNG">
        <Steps
          items={[
            {
              title: 'Drop the PNG',
              detail:
                'The tool confirms the format from the file bytes and reads the header to learn whether the image carries an alpha channel.',
            },
            {
              title: 'Choose lossless or lossy',
              detail:
                'The lossless setting hides the quality slider. Lossy exposes the slider and compresses the colour data, keeping transparency.',
            },
            {
              title: 'The WebP is encoded',
              detail:
                'The browser’s own WebP encoder — verified with a test encode before it is offered — writes the file with the alpha channel included.',
            },
            {
              title: 'Sizes are compared',
              detail:
                'The readout shows the PNG and WebP byte counts and the percentage change. Switch modes to see both figures for your image.',
            },
            {
              title: 'Download',
              detail: 'The file keeps its name with the extension changed to .webp.',
            },
          ]}
        />
      </Section>

      <Section id="settings" eyebrow="Settings" title="The two modes and one slider">
        <DefinitionList
          items={[
            {
              term: 'Lossless WebP',
              detail:
                'Off by default. Turn it on for screenshots, icons, diagrams and anything with text. Inspect the saved edges at full size.',
            },
            {
              term: 'Quality',
              detail:
                'Shown in lossy mode only, 1 to 100, default 88. For a photograph saved as PNG, 80 to 90 is generous; the saving over the PNG is enormous either way.',
            },
            {
              term: 'Output',
              detail:
                'Fixed to WebP. The switcher leads to PNG-to-JPG if the destination cannot read WebP — bearing in mind JPG loses the transparency.',
            },
            {
              term: 'Unexpected input',
              detail:
                'A JPG or WebP dropped here still converts. A WebP source is renamed with a “-converted” suffix so the original is not replaced.',
            },
          ]}
        />
      </Section>

      <Section id="formats" eyebrow="Formats and limits" title="Where WebP may not be the answer">
        <LimitList
          items={[
            'Compatibility is broad but not universal. A few older applications and some upload forms still refuse WebP. Keep the PNG if the destination is outside your control.',
            'Lossless WebP is not guaranteed to be smaller. Tiny images and already-optimised PNGs occasionally come out larger; the readout warns when that happens.',
            'Lossy mode softens edges. Text, line art and pixel art need lossless mode to look right.',
            'Animated PNG (APNG) is flattened to its first frame; this is a still-image tool.',
            'Metadata is dropped. PNG text chunks and colour profiles are not carried across.',
            'Images over roughly 100 megapixels are refused because the canvas allocation normally fails.',
          ]}
        />
      </Section>
    </ToolPage>
  );
}
