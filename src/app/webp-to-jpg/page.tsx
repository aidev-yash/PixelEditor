import type { Metadata } from 'next';
import Link from 'next/link';
import { DefinitionList, LimitList, Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { ConvertTool } from '@/components/tools/ConvertTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { getTool } from '@/lib/tools';

const SLUG = 'webp-to-jpg';

export const metadata: Metadata = toolMetadata(getTool(SLUG));

const FEATURES = [
  'Convert WebP to JPG',
  'Quality slider with live output size',
  'Background colour for transparent WebP areas',
  'Warns when the WebP carries transparency',
  'Runs in the browser with no upload',
];

const FAQ: FaqItem[] = [
  {
    q: 'How do I convert a WebP to JPG?',
    a: 'Choose the WebP file, preview it at the default quality and save the JPG. Changing the filename alone leaves the original WebP data in place.',
  },
  {
    q: 'Will converting WebP to JPG lose quality?',
    a: 'A little, because JPG is lossy and the WebP was probably lossy too, so you are compressing twice. At the default quality of 88 the loss is not visible at normal sizes. There is no way to make the JPG better than the WebP; the aim is to make it no worse than it needs to be.',
  },
  {
    q: 'Can I keep a transparent background?',
    a: 'JPG flattens transparent areas onto a solid colour. Keep the WebP if the picture needs to blend into different backgrounds.',
  },
  {
    q: 'Does converting an animated WebP keep the motion?',
    a: 'A JPG stores a single still image. Keep the original animation if you need motion.',
  },
  {
    q: 'Which is better, WebP or JPG?',
    a: 'For the web, WebP: smaller at the same quality, with transparency. For everything else, JPG wins on compatibility — it has been readable by every program for thirty years. This page exists because compatibility is the problem you have right now.',
  },
  {
    q: 'Is the WebP uploaded to convert it?',
    a: 'No. The WebP is decoded and the JPG encoded inside this tab. No request carrying the image is sent.',
  },
];

export default function WebpToJpgPage() {
  return (
    <ToolPage
      slug={SLUG}
      workspace={
        <ConvertTool
          to="image/jpeg"
          sourceLabel="WebP"
          expectedSource={['image/webp']}
        />
      }
      features={FEATURES}
      faq={FAQ}
      relatedIntro="The reverse conversion, and the pages that keep transparency when JPG cannot."
    >
      <Section id="overview" eyebrow="Overview" title="How do I convert a WebP to JPG without a dark background?">
        <p>Select the WebP file and choose the background colour that matches its destination. Check transparent corners and the edges of text in the preview. Then save the JPG and reopen it in the app that needs it.</p>
        <p>For a folder of pictures, <Link href="/batch-image-converter/">convert multiple images to JPG</Link> and download a ZIP.</p>
      </Section>

      <Section id="example" eyebrow="Tested example" title="Trade file size for compatibility">
        <p>An 800 × 1280 WebP test image occupied 7,676 bytes. The default JPG downloaded in Chromium was 19,631 bytes. Both files had the same resolution, but only the second was a JPEG.</p>
        <p><Link href="/image-compressor/">Reduce the JPG file size for a form.</Link></p>
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="The conversion">
        <Steps
          items={[
            {
              title: 'Drop the WebP',
              detail:
                'The tool confirms the format from the file bytes — a .webp that is really a JPG is identified as such — and checks the header for an alpha channel.',
            },
            {
              title: 'The image is decoded',
              detail:
                'The browser turns the WebP into raw pixels. Both lossy and lossless WebP decode the same way; animated WebP yields its first frame.',
            },
            {
              title: 'Transparency is flattened',
              detail:
                'If the WebP had transparent areas, they are blended onto the background colour. The tool warns you first.',
            },
            {
              title: 'The JPG is encoded',
              detail:
                'The pixels are written as JPEG at the quality you set. The readout shows the finished byte count.',
            },
            {
              title: 'Download',
              detail: 'The file keeps its name with the extension changed to .jpg.',
            },
          ]}
        />
      </Section>

      <Section id="settings" eyebrow="Settings" title="What you control">
        <DefinitionList
          items={[
            {
              term: 'Quality',
              detail:
                '1 to 100, default 88. The WebP has already been compressed once, so a high setting here keeps the second compression from being visible.',
            },
            {
              term: 'Fill colour',
              detail:
                'Replaces transparent pixels. White by default; match the page or document the JPG will sit on. Ignored when the WebP has no alpha channel.',
            },
            {
              term: 'Output',
              detail:
                'Fixed to JPG. The switcher above the article leads to JPG-to-WebP if you need to go back the other way.',
            },
            {
              term: 'Unexpected input',
              detail:
                'A PNG or JPG dropped here still converts. A JPG source is renamed with a “-converted” suffix so the original is not overwritten.',
            },
          ]}
        />
      </Section>

      <Section id="formats" eyebrow="Formats and limits" title="What JPG takes away">
        <LimitList
          items={[
            'Transparency is gone. Every see-through pixel becomes the fill colour. For a transparent result, the batch converter can write PNG instead.',
            'Animation is gone. An animated WebP gives one JPG of its first frame.',
            'Quality is compressed twice. A lossy WebP turned into a JPG carries both sets of artefacts; keep the WebP as your master copy.',
            'Sharp edges soften. Screenshots of text or interfaces look better as PNG than as JPG.',
            'Metadata is dropped. Any EXIF or colour profile in the WebP is not carried into the JPG.',
            'Images over roughly 100 megapixels are refused because the canvas cannot usually be allocated.',
          ]}
        />
      </Section>
    </ToolPage>
  );
}
