import type { Metadata } from 'next';
import Link from 'next/link';
import { DefinitionList, LimitList, Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { ConvertTool } from '@/components/tools/ConvertTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'png-to-jpg';

export const metadata: Metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Convert PNG to JPG with a quality slider',
  'Choose the background colour for transparent areas',
  'Warns when the source has transparency',
  'Before and after size comparison',
  'Runs in the browser with no upload',
];

const FAQ: FaqItem[] = [
  {
    q: 'Can I make the JPG transparent again?',
    a: 'The background becomes part of the JPG. Keep the original PNG so you can choose another colour or reuse the transparent version later.',
  },
  {
    q: 'What quality should I use for PNG to JPG?',
    a: 'For photographs and screenshots of photographs, 80 to 88 keeps them visually identical at a fraction of the size. For screenshots of text and user interfaces, JPG is the wrong format at any quality — crisp edges develop halos — and WebP or a smaller PNG will serve you better.',
  },
  {
    q: 'Why is the JPG larger than my PNG?',
    a: 'It happens with flat graphics. A PNG of a logo with three colours compresses to a few KB because PNG loves flat areas; JPG spends bytes fighting the sharp edges. The tool flags this when it occurs. For that kind of image, keep the PNG or try WebP.',
  },
  {
    q: 'Can I choose a transparent background for the JPG?',
    a: 'No — the format cannot store one. If the destination needs transparency, convert to WebP instead, which keeps the alpha channel and is still far smaller than PNG.',
  },
  {
    q: 'Does converting to JPG remove the PNG metadata?',
    a: 'Yes. The output is a freshly encoded JPEG with no text chunks, no colour profile and no EXIF. If you need to know what the PNG carried, inspect it with the EXIF remover first.',
  },
  {
    q: 'Is the PNG uploaded anywhere during the conversion?',
    a: 'No. The PNG is decoded, flattened onto the background colour and encoded as JPEG entirely inside this tab. No request carries the image, and you can verify that in the browser’s network panel.',
  },
];

export default function PngToJpgPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={
        <ConvertTool
          to="image/jpeg"
          sourceLabel="PNG"
          expectedSource={['image/png']}
          defaultQuality={85}
        />
      }
      features={FEATURES}
      faq={FAQ}
      relatedIntro="If a smaller file is the real goal, or you need to keep transparency, these are the pages to try next."
    >
      <Section id="overview" eyebrow="Overview" title="What happens to transparent areas when I save a JPG?">
        <p>JPG needs a solid colour behind transparent pixels. Choose the background before downloading. For a logo on a white page, try white and inspect the outline at its final size.</p>
        <p>If the image must sit on several backgrounds, keep the original PNG or <Link href="/png-to-webp/">save a transparent WebP</Link>.</p>
      </Section>

      <Section id="example" eyebrow="Tested example" title="When JPG makes a graphic larger">
        <p>In Chromium, a simple 800 × 1280 PNG illustration took 10,225 bytes. At quality 85 the JPG took 18,067 bytes. Smooth areas and sharp edges can favour PNG. Only use the larger file if JPG is required.</p>
        <p>For a strict upload limit, <Link href="/image-compressor/">check the JPG against a KB limit</Link>.</p>
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="From PNG to JPG in the browser">
        <Steps
          items={[
            {
              title: 'Drop the PNG',
              detail:
                'The tool checks the file bytes to confirm the format and reads the PNG header to see whether the image carries an alpha channel.',
            },
            {
              title: 'Set the quality',
              detail:
                'The slider defaults to 85. The output size updates as you move it, so you can watch the trade-off rather than guess it.',
            },
            {
              title: 'Choose a background',
              detail:
                'If the PNG has transparent pixels, they are blended onto this colour. White suits most documents; match your page colour for web graphics.',
            },
            {
              title: 'The JPG is encoded',
              detail:
                'The flattened pixels are written as JPEG at the chosen quality. The readout shows the finished byte count and the percentage change.',
            },
            {
              title: 'Download',
              detail: 'The file keeps its name with the extension changed to .jpg.',
            },
          ]}
        />
      </Section>

      <Section id="settings" eyebrow="Settings" title="The three things you control">
        <DefinitionList
          items={[
            {
              term: 'Quality',
              detail:
                '1 to 100. Higher keeps more detail and more bytes. 85 is the default because PNG sources are often screenshots, and screenshots show compression sooner than photographs do.',
            },
            {
              term: 'Fill colour',
              detail:
                'The colour that replaces transparency. Only relevant when the source has transparent pixels; harmless otherwise.',
            },
            {
              term: 'Output',
              detail:
                'Fixed to JPG. Use the switcher for a different target — PNG to WebP keeps transparency and is usually smaller still.',
            },
            {
              term: 'Unexpected input',
              detail:
                'Dropping a JPG, WebP or other format here still works; the tool notes the mismatch and converts anyway. A JPG source is renamed with a “-converted” suffix so the original is not replaced.',
            },
          ]}
        />
      </Section>

      <Section id="formats" eyebrow="Formats and limits" title="What JPG cannot do">
        <LimitList
          items={[
            'No transparency. Every see-through pixel becomes the fill colour, permanently. There is no setting that avoids this — it is the format.',
            'Sharp edges soften. Text, line art and user-interface screenshots develop faint halos at any quality below the maximum. Those images belong in PNG or WebP.',
            'Flat graphics can grow. A three-colour logo is smaller as PNG than as JPG; the tool warns when the output is larger than the input.',
            'Detail is discarded. Once written as JPG, the exact PNG pixels are gone from that file. Keep the PNG if you may need them.',
            'No metadata is carried across. PNG text chunks and colour profiles are dropped.',
            'Images beyond roughly 100 megapixels are refused because the canvas cannot usually be allocated.',
          ]}
        />
      </Section>
    </ToolPage>
  );
}
