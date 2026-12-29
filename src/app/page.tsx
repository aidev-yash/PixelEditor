import type { Metadata } from 'next';
import Link from 'next/link';
import { AboutSection } from '@/components/content/AboutSection';
import { Faq } from '@/components/content/Faq';
import { Reveal } from '@/components/content/Reveal';
import { BenefitList, LimitList, Section, Steps } from '@/components/content/Section';
import { JsonLd } from '@/components/layout/JsonLd';
import { faqJsonLd, pageMetadata, type FaqItem } from '@/lib/seo';
import { BRAND } from '@/lib/site';
import { toolHref, toolsByCategory } from '@/lib/tools';

export const metadata: Metadata = pageMetadata({
  title: 'Image Resizer, Compressor & Converter Online | PixelEditor',
  description: 'Pick a tool to check pixels, resize a photo, compress a file for a form or convert its format. All 14 tools work in your browser without uploading your image.',
  path: '/',
});

const FAQ: FaqItem[] = [
  {
    q: 'Are my images uploaded to a server?',
    a: 'Your browser reads the image on your device. The host receives ordinary requests for the site files, but the tools do not send your photo to a processing server.',
  },
  {
    q: 'Do I need an account or an app?',
    a: 'No. Open the tool in your browser, choose your file and download the result.',
  },
  {
    q: 'Is there a watermark or a file-size paywall?',
    a: 'No watermark is added to any output, and no feature is held back for a paid tier. The practical limits are your device’s memory and the formats your browser can write, not a billing plan.',
  },
  {
    q: 'Which image formats can I use?',
    a: 'Most browsers can open JPG, PNG, WebP, GIF and BMP. AVIF support varies. Check each tool’s output options before editing. Converting an animated image can leave you with a single frame.',
  },
  {
    q: 'Why does the site need JavaScript?',
    a: 'JavaScript runs the editor on your device. The written guides remain readable with scripts disabled.',
  },
  {
    q: 'Does it work on a phone?',
    a: 'Yes, in a current mobile browser. Very large photographs are more likely to fail on a phone than on a laptop, because a mobile browser tab has much less memory to hold a decoded image, and a long batch will also make the device warm.',
  },
];

export default function HomePage() {
  const groups = toolsByCategory();

  return (
    <>
      <div className="mx-auto max-w-shell px-[var(--shell-x)] pb-16 pt-10 sm:pt-14">
        <Reveal delay={40}>
          <header className="max-w-prose">
            <h1 className="font-display text-3xl leading-[1.05] text-ink sm:text-5xl">
              {BRAND} – Free Online Image Tools
            </h1>
            <p className="mt-5 text-lg text-ink-muted">
              Check a photo’s resolution, resize it in pixels or reduce its file size in KB.
              All fourteen tools work in your browser without uploading your photos.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { slug: 'image-dimensions-checker', label: 'Check resolution' },
                { slug: 'image-resizer', label: 'Resize pixels' },
                { slug: 'image-compressor', label: 'Reduce file size' },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={toolHref(item.slug)}
                  className="quick-pill border border-instrument bg-instrument px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="#all-tools"
                className="quick-pill border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-instrument hover:bg-surface"
              >
                See all fourteen
              </a>
            </div>
          </header>
        </Reveal>

        {/* The tool directory sits high on the page: on the homepage this is the
            thing a visitor came for, in place of a workspace. */}
        <section id="all-tools" className="mt-12 scroll-mt-20">
          <Reveal delay={80}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-instrument pb-3">
              <h2 className="font-display text-2xl leading-tight text-ink">Every tool</h2>
              <p className="font-mono text-2xs uppercase tracking-wider text-ink-muted">
                14 tools
              </p>
            </div>
          </Reveal>

          <div className="mt-6 space-y-10">
            {groups.map((group, groupIdx) => (
              <Reveal key={group.category} delay={groupIdx * 70}>
                <div>
                  <h3 className="font-mono text-2xs uppercase tracking-wider text-ink-muted">
                    {group.category}
                  </h3>
                  <ul className="mt-3 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
                    {group.tools.map((tool) => (
                      <li key={tool.slug} className="tool-card bg-surface">
                        <Link
                          href={toolHref(tool.slug)}
                          className="group flex h-full flex-col gap-1.5 p-5 transition-colors hover:bg-paper"
                        >
                          <span className="text-base font-semibold text-ink group-hover:text-signal">
                            {tool.name}
                          </span>
                          <span className="text-sm text-ink-muted">{tool.blurb}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <article className="mt-16 space-y-12">
          <Section
            id="how-it-works"
            eyebrow="How it works"
            title="Do you need fewer pixels or a smaller file?"
          >
            <p>
              Look at the units next to the file picker. A photo can be the right shape
              and still take up too much space. Check both requirements before you submit.
            </p>
            <Steps items={[
              { title: 'Pixels (px)', detail: 'A request for 400 × 640 means 400 pixels wide and 640 high. Check the original dimensions before resizing.' },
              { title: 'File size (KB or MB)', detail: 'A file limit applies to the saved bytes. Choose the compressor and set the maximum your form accepts.' },
              { title: 'Both together', detail: 'Get the shape and dimensions right first. When compressing, turn off automatic dimension reduction to preserve those pixels.' },
            ]} />
            <p className="mt-4">
              After saving, <Link href="/image-dimensions-checker/">check the file size and dimensions</Link> before you submit.
            </p>
          </Section>

          <Section
            id="why-pixeleditor"
            eyebrow="Why use it"
            title="What you can check before saving"
          >
            <BenefitList items={[
              { title: 'The right shape', detail: 'Compare the width and height with the form. Crop first if the photo needs a different shape.' },
              { title: 'The actual file size', detail: 'For a strict limit, check the final byte count. A file labelled 100 KB can be too large.' },
              { title: 'The right format', detail: 'Choose the format the form accepts. Renaming a file does not convert it.' },
            ]} />
          </Section>

          <Section id="privacy" eyebrow="Privacy" title="Where does my photo go?">
        <p>The tools work in your browser. Your image stays on your device. The host can receive ordinary page requests, and your browser can remember a theme you choose. Read the <Link href="/privacy/">Privacy Policy</Link> for details.</p>
      </Section>

          <Section id="limits" eyebrow="Limitations" title="Where a browser-based tool runs out">
            <p>
              Running on your device has real trade-offs, and it is better to know them before you
              start a large job than halfway through one.
            </p>
            <LimitList
              items={[
                'Very large images can exhaust the tab’s memory. Anything over roughly 100 megapixels is refused outright, because a canvas that size usually fails to allocate.',
                'Batches are capped at 50 files per run and processed one after another, which keeps memory use predictable but means a big folder takes several runs.',
                'Animated GIFs and animated WebP are flattened to a single frame — these tools work on still images.',
                'AVIF and WebP output depend on your browser. Each tool asks the browser to encode a tiny test image first and only offers the format if it succeeds.',
                'Re-encoding a JPG always loses a little detail, whatever quality you choose, because JPEG is lossy by design. Cropping and rotating are no exception.',
                'Metadata removal keeps the picture data byte for byte in JPG, PNG and WebP. Other containers are cleaned by writing a fresh file instead, which re-compresses the picture once.',
              ]}
            />
          </Section>

          <Faq items={FAQ} />
          <AboutSection />
        </article>
      </div>

      <JsonLd data={faqJsonLd(FAQ)} />
    </>
  );
}
