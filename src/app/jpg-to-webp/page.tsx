import type { Metadata } from 'next';
import Link from 'next/link';
import { DefinitionList, LimitList, Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { ConvertTool } from '@/components/tools/ConvertTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'jpg-to-webp';

export const metadata: Metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Convert JPG to WebP with a quality slider',
  'Live size comparison against the original',
  'Optional lossless WebP mode',
  'Encoder support verified before the option is offered',
  'Runs in the browser with no upload',
];

const FAQ: FaqItem[] = [
  {
    q: 'How do I decide which copy to keep?',
    a: 'Compare both files at the size they will appear on the page. Keep a smaller WebP only if the details look good and the destination supports it.',
  },
  {
    q: 'What quality should I use?',
    a: 'Start at the default and move the slider in small steps. A quality number in WebP does not correspond to the same number in JPG.',
  },
  {
    q: 'Which browsers and apps can open WebP?',
    a: 'Every current browser — Chrome, Edge, Firefox and Safari — has displayed WebP since 2020 or earlier. Modern operating systems preview it. The gaps are older desktop software, some email clients and a few upload forms that whitelist only JPG and PNG. For those, keep a JPG copy.',
  },
  {
    q: 'Should I use lossless WebP for a JPG?',
    a: 'Almost never. Lossless mode stores every pixel exactly, including the JPEG artefacts that are already in the picture, and the result is usually larger than the JPG. It exists for screenshots and flat graphics coming from PNG, not for photographs.',
  },
  {
    q: 'Why is the WebP option missing or greyed out?',
    a: 'Because this browser failed the encoder test. Before offering WebP the tool asks the browser to encode a tiny test image and checks the result. Every current desktop and mobile browser passes; if yours does not, updating it is the fix.',
  },
  {
    q: 'Is the JPG uploaded to convert it?',
    a: 'No. The JPG is decoded and the WebP encoded entirely inside this tab. No request carries the image; the only network traffic is the page itself.',
  },
];

export default function JpgToWebpPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={
        <ConvertTool
          to="image/webp"
          sourceLabel="JPG"
          expectedSource={['image/jpeg']}
        />
      }
      features={FEATURES}
      faq={FAQ}
      relatedIntro="WebP is one option among several for page weight. These pages cover the others."
    >
      <Section id="overview" eyebrow="Overview" title="Is WebP always smaller than JPG?">
        <p>The answer depends on the picture and quality setting. Compare the byte counts and look at hair, lettering and fine edges. Keep the JPG if it looks cleaner or is already smaller.</p>
        <p>Starting with a transparent file? Use <Link href="/png-to-webp/">PNG to WebP</Link>. If the destination rejects WebP, <Link href="/webp-to-jpg/">save a JPG</Link> or reuse your original.</p>
      </Section>

      <Section id="example" eyebrow="Tested example" title="Compare a small illustration">
        <p>In Chromium, an 800 × 1280 JPG illustration went from 29,443 bytes to 9,338 bytes as WebP at the default settings. Photos with busy backgrounds can behave differently.</p>
        <p><Link href="/batch-image-converter/">Convert a group of images to WebP.</Link></p>
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="What the converter does">
        <Steps
          items={[
            {
              title: 'Drop the JPG',
              detail:
                'The bytes are checked to confirm the format, the original size is shown, and any EXIF rotation is applied so the WebP comes out upright.',
            },
            {
              title: 'The encoder is verified',
              detail:
                'The page asks the browser to encode a tiny WebP test image. Only if that produces a real WebP is the conversion allowed to run.',
            },
            {
              title: 'Set the quality',
              detail:
                'The default is 88. Moving the slider re-encodes the image and updates the output size, so you can find the point where the saving stops being worth it.',
            },
            {
              title: 'Compare',
              detail:
                'The before and after previews sit side by side with their sizes. Compare a busy, detailed area in both to judge the quality yourself.',
            },
            {
              title: 'Download',
              detail: 'The file keeps its name with the extension changed to .webp.',
            },
          ]}
        />
      </Section>

      <Section id="settings" eyebrow="Settings" title="The controls">
        <DefinitionList
          items={[
            {
              term: 'Quality',
              detail:
                '1 to 100 in lossy mode. WebP degrades more gracefully than JPEG at the low end, so 75 in WebP often looks better than 75 in JPEG.',
            },
            {
              term: 'Lossless WebP',
              detail:
                'Stores every pixel exactly and hides the quality slider. For a JPG source this usually produces a file larger than the original; it is here for completeness, not as a recommendation.',
            },
            {
              term: 'Output',
              detail:
                'Fixed to WebP. The switcher above the article leads to the JPG-to-PNG and WebP-to-JPG pages if you need a different target.',
            },
            {
              term: 'Unexpected input',
              detail:
                'A PNG or WebP dropped here still converts. A WebP source is renamed with a “-converted” suffix so the original is not overwritten.',
            },
          ]}
        />
      </Section>

      <Section id="formats" eyebrow="Formats and limits" title="What to know before switching to WebP">
        <LimitList
          items={[
            'Compatibility is broad but not universal. A few older applications, email clients and upload forms still refuse WebP; keep the JPG if the destination is outside your control.',
            'Re-encoding is lossy. JPEG artefacts already in the source are carried into the WebP and a little more detail is lost on top. Converting from the original RAW or PNG, if you have it, gives a better WebP than converting from a JPG.',
            'Lossless WebP of a photograph is a large file. Use it for graphics, not for this.',
            'Metadata is dropped. The WebP has no EXIF, GPS or colour profile.',
            'The WebP option only appears where the browser proves it can encode it. This is nearly everywhere, but not guaranteed.',
            'Images over roughly 100 megapixels are refused because the canvas cannot usually be allocated.',
          ]}
        />
      </Section>
    </ToolPage>
  );
}
