import type { Metadata } from 'next';
import Link from 'next/link';
import { DefinitionList, LimitList, Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { ConvertTool } from '@/components/tools/ConvertTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'jpg-to-png';

export const metadata: Metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Convert JPG and JPEG to PNG',
  'Lossless output — no quality setting to get wrong',
  'Detects the real format from the file bytes',
  'Before and after size comparison',
  'Runs in the browser with no upload',
];

const FAQ: FaqItem[] = [
  {
    q: 'When should I keep the original JPG?',
    a: 'Keep it if the destination accepts JPEG and the file already looks right. Converting to PNG cannot recover detail lost when the JPG was saved.',
  },
  {
    q: 'Can I edit a converted PNG repeatedly?',
    a: 'Yes. Keeping a working copy as PNG avoids another round of JPEG compression each time you save your edits.',
  },
  {
    q: 'Will the background become transparent?',
    a: 'No. A JPG contains no transparent pixels. Remove the background in an editor if you need transparency.',
  },
  {
    q: 'Is there a quality slider?',
    a: 'No. PNG stores the decoded image without choosing a lossy quality level.',
  },
  {
    q: 'Is JPEG the same as JPG?',
    a: 'Yes. Both filename extensions refer to the same format.',
  },
  {
    q: 'Is my photo uploaded to convert it?',
    a: 'No. The JPG is decoded in this tab and the pixels are re-encoded as PNG on your device. There is no server in the process and no request carrying your image.',
  },
];

export default function JpgToPngPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={
        <ConvertTool
          to="image/png"
          sourceLabel="JPG"
          expectedSource={['image/jpeg']}
        />
      }
      features={FEATURES}
      faq={FAQ}
      relatedIntro="Going the other way, or on to WebP, is a page away. These are the neighbouring conversions."
    >
      <Section id="overview" eyebrow="Overview" title="When to convert a JPG to PNG">
        <p>Use PNG when an editor or form requires it. Saving as PNG preserves the picture as decoded, including any blur or blocky edges from the original JPEG.</p>
      </Section>

      <Section id="example" eyebrow="Tested example" title="Why is the PNG bigger than the original JPG?">
        <p>In Chromium, an 800 × 1280 illustration grew from a 29.4 KB JPG to a 122.3 KB PNG. That is about 4.2 times the size, with exactly the same width and height. Photos and graphics compress differently.</p>
        <p>If file size matters more than the format, <Link href="/jpg-to-webp/">compare WebP</Link>. To convert several files at once, use the <Link href="/batch-image-converter/">batch converter</Link>.</p>
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="The conversion, step by step">
        <Steps
          items={[
            {
              title: 'Drop the JPG',
              detail:
                'The tool reads the first bytes to confirm it really is a JPEG, regardless of what the extension claims, and shows the original size.',
            },
            {
              title: 'The image is decoded',
              detail:
                'The JPEG is turned into raw pixels in memory. Any EXIF orientation is applied so the PNG comes out upright.',
            },
            {
              title: 'The pixels are written as PNG',
              detail:
                'PNG compression is lossless, so the encoder stores every pixel exactly as decoded. This is why there is no slider.',
            },
            {
              title: 'Sizes are compared',
              detail:
                'The readout shows the original and the PNG side by side. Expect the PNG to be larger — it is the expected outcome, not a fault.',
            },
            {
              title: 'Download',
              detail: 'The file keeps its name with the extension changed to .png.',
            },
          ]}
        />
      </Section>

      <Section id="settings" eyebrow="Settings" title="What you can and cannot adjust">
        <DefinitionList
          items={[
            {
              term: 'Output',
              detail:
                'Fixed to PNG. The page is the choice; if you want a different target, the other conversion pages are one click away in the switcher.',
            },
            {
              term: 'Quality',
              detail:
                'None. PNG is lossless, so every pixel from the decoded JPG is stored exactly. There is nothing to trade off.',
            },
            {
              term: 'Transparency',
              detail:
                'Not applicable on input — a JPG cannot carry it — so the PNG is written fully opaque.',
            },
            {
              term: 'Unexpected input',
              detail:
                'If you drop something that is not a JPG, the tool tells you and converts it anyway. A PNG dropped here comes out as a PNG with a “-converted” suffix so nothing is overwritten.',
            },
          ]}
        />
      </Section>

      <Section id="formats" eyebrow="Formats and limits" title="What to expect from the output">
        <LimitList
          items={[
            'Check the final byte count against any upload limit. A format change can increase file size even when the dimensions stay the same.',
            'JPEG compression artefacts are preserved exactly. The PNG is a faithful copy of the decoded JPG, blocks and all.',
            'No EXIF, GPS or colour profile is carried across. The PNG contains pixels and nothing else.',
            'CMYK JPEGs are decoded to RGB by the browser, which can shift colours slightly. Most JPGs are RGB and unaffected.',
            'Images beyond roughly 100 megapixels are refused because the canvas allocation normally fails.',
            'Progressive and baseline JPEGs are both fine; the browser handles either.',
          ]}
        />
      </Section>
    </ToolPage>
  );
}
