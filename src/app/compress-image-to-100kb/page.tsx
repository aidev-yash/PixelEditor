import Link from 'next/link';
import { Section, Steps } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { CompressorTool } from '@/components/tools/CompressorTool';
import { toolMetadata, type FaqItem } from '@/lib/seo';
import { HUNDRED_KB } from '@/lib/tools';

export const metadata = toolMetadata(HUNDRED_KB);

const FAQ: FaqItem[] = [
  {
    q: 'Why does my form reject a file labelled 99 KB?',
    a: 'Some screens divide bytes by 1,024 and round the result. A file containing 101,442 bytes can then appear as 99 KB. A form that requires fewer than 100,000 bytes will reject it. This tool checks the actual byte count.',
  },
  {
    q: 'Does a 100 KB photo have a fixed width and height?',
    a: 'No. A plain background usually compresses more easily than detailed foliage. Two photos with the same dimensions can have very different file sizes. Check both the size limit and any pixel requirements.',
  },
  {
    q: 'What if my image is already below 100 KB?',
    a: 'If the original also meets the format and pixel requirements, use it as it is. Saving another JPG can lose detail. Check the form for a minimum size as well.',
  },
  {
    q: 'Can I keep a transparent background?',
    a: 'Choose PNG or WebP if the form allows it. PNG has no quality slider, so you may have to allow smaller dimensions. Saving as JPG fills transparent areas with white.',
  },
  {
    q: 'Will this produce exactly 100 KB?',
    a: 'The largest passing file here is 99,999 bytes. The result may be smaller. A file of exactly 100,000 bytes would fail a strict “under 100 KB” rule.',
  },
];

export default function HundredKbPage() {
  return (
    <ToolPage parentSlug="image-compressor" slug={HUNDRED_KB.slug} workspace={<CompressorTool limitKb={100} />}
      features={['Checks the final file against 100,000 bytes', 'Shows the difference in bytes', 'Optional dimension reduction']}
      faq={FAQ} relatedIntro="Have another limit or a required photo shape?">
      <Section id="overview" eyebrow="Before you submit" title="Does the form specify pixels too?">
        <p>
          If the form only says “under 100 KB”, leave dimension reduction on.
          If it asks for a 400 × 640 photo as well, first check the
          {' '}<Link href="/image-dimensions-checker/">original dimensions</Link>.
          Use the <Link href="/image-resizer/">image resizer</Link> if necessary, then
          select the resized file here and turn off <strong>Reduce dimensions if needed</strong>.
        </p>
      </Section>
      <Section id="how-it-works" eyebrow="How to use it" title="Check the file that you will submit">
        <Steps items={[
          { title: 'Select the photo.', detail: 'The limit is already set. On a phone, tap Original and Result to compare the two versions.' },
          { title: 'Match the accepted format.', detail: 'If the form requires a JPG, open More options and choose JPG. Renaming a PNG file does not convert it.' },
          { title: 'Read the final byte count.', detail: 'Download becomes available when the file fits. Confirm the dimensions and check that faces or small text are clear.' },
        ]} />
      </Section>
      <Section id="example" eyebrow="Tested example" title="Two photos, the same pixel dimensions">
        <p>
          In a Chromium test, a 3840 × 2400 JPG went from 826,734 to
          <strong> 99,096 bytes</strong> without changing its dimensions.
          That left 904 bytes below the limit.
        </p>
        <p>
          A second JPG started at the same dimensions and 1,111,289 bytes.
          With resizing allowed, the result was 2458 × 1536 and
          <strong> 99,339 bytes</strong>. The second file passed the size check,
          but it would be unsuitable for a form that required the original dimensions.
          Different photos and browsers give different results.
        </p>
      </Section>
      <Section id="formats" eyebrow="Troubleshooting" title="Why might a form reject a photo under 100 KB?">
        <p>
          If dimensions are flexible, allow smaller dimensions or <Link href="/image-cropper/">crop
          empty space</Link> first. If both the format and dimensions are fixed, try a simpler
          photo. Check the form’s own instructions before changing either requirement.
        </p>
        <p>
          For <Link href="/resize-image-to-20kb/">20 KB</Link>, <Link href="/image-resizer-50kb/">50 KB</Link> or <Link href="/resize-image-to-200kb/">200 KB</Link>, choose the matching limit. For a custom size, open the
          {' '}<Link href="/image-compressor/">adjustable image compressor</Link>.
        </p>
        <p>If the file is below the maximum, check for a minimum size, a required format and exact pixel dimensions. Reopen the download in the <Link href="/image-dimensions-checker/">image size checker</Link>. A renamed extension can still hide the wrong format.</p>
      </Section>
    </ToolPage>
  );
}
