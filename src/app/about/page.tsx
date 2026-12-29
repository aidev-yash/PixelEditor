import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, LegalSection, type LegalTocItem } from '@/components/content/LegalPage';
import { aboutPageJsonLd, pageMetadata } from '@/lib/seo';
import { BRAND, SITE_ALIASES } from '@/lib/site';
import { toolHref, toolsByCategory } from '@/lib/tools';

export const metadata: Metadata = pageMetadata({
  title: 'About Us: Online Image Editing Tools | PixelEditor',
  description: 'Learn who maintains PixelEditor, how the 14 tools process images in your browser, and which limits depend on your device.',
  path: '/about/',
});

const TOC: LegalTocItem[] = [
  { id: 'what', title: 'What can the tools do on my device?' },
  { id: 'why', title: 'Why local processing' },
  { id: 'how', title: 'How it is built' },
  { id: 'claims', title: 'What the site can and cannot protect' },
  { id: 'who', title: 'Who this is for' },
  { id: 'tools', title: 'The tools' },
  { id: 'not', title: 'What this is not' },
  { id: 'cost', title: 'How it is paid for' },
  { id: 'disclosure', title: 'Disclosure' },
];

export default function AboutPage() {
  const groups = toolsByCategory();

  return (
    <LegalPage
      title={`About ${BRAND}`}
      deck="What the 14 tools do, how they handle your files and where their limits are."
      path="/about/"
      crumbName="About"
      toc={TOC}
      dated={false}
      jsonLd={[aboutPageJsonLd()]}
    >
      <LegalSection id="what" title="What can the tools do on my device?">
        <p>PixelEditor lets you check image dimensions, crop, rotate, resize, compress, change formats and remove metadata in a browser. For a group of files, you can resize, compress or convert them together. The <Link href="/#all-tools">tool directory</Link> lists all 14 tools.</p>
        <p>PixelEditor is the main name of this website. Its alternative names are {SITE_ALIASES.slice(0, -1).join(', ')} and {SITE_ALIASES[SITE_ALIASES.length - 1]}.</p>
      </LegalSection>

      <LegalSection id="why" title="Why local processing">
        <p>A photo can contain a face, an address or hidden GPS coordinates. Your browser reads it on your device so you can edit it without sending the file to a processing server. Loading the website and opening new tools can still require a connection.</p>
      </LegalSection>

      <LegalSection id="how" title="How it is built">
        <p>
          Each tool reads your file into the page’s memory, decodes it into an image, redraws it onto
          a canvas with whatever change you asked for, and encodes the result back into a file. The
          browser’s own graphics and codec implementations do the heavy lifting; heavier jobs are
          handed to a Web Worker, which is a background thread in the same tab, so the interface
          stays responsive while a large photograph is processed.
        </p>
        <p>
          The site itself is a set of static files — HTML, CSS, JavaScript and fonts. There is no
          application server, no database and no API. That is not a detail of the hosting
          arrangement; it is the reason the privacy claims on this site can be specific. A backend
          that does not exist cannot store your images.
        </p>
        <p>
          A few smaller decisions follow the same logic. Fonts are downloaded at build time and
          served from this site, so no font provider sees your visit. The metadata parser and the ZIP
          builder are bundled into the site and loaded from it on demand rather than pulled from
          someone else’s content delivery network. Output formats are offered only after the browser
          has been asked to encode a tiny test image and has produced a valid result — which is why
          AVIF appears on some devices and not others, instead of failing silently after you have
          processed fifty files.
        </p>
      </LegalSection>

      <LegalSection id="claims" title="What the site can and cannot protect">
        <p>The tools process files in the browser. Opening the site still sends page requests to its host. If you choose light or dark mode, your browser can <Link href="/cookies/#storage">remember your theme</Link>. Downloads and backups remain under your control. See the <Link href="/privacy/">Privacy Policy</Link> for details.</p>
      </LegalSection>

      <LegalSection id="who" title="Who this is for">
        <p>
          Anyone with an image and a requirement attached to it. A photograph that has to be under
          500 KB for a form that keeps rejecting it. A folder of product shots that all need the same
          width. A screenshot that needs to become a JPG because the software at the other end is
          twenty years old. A picture of something you are selling that should not carry the
          coordinates of your home.
        </p>
        <p>
          It is particularly for people who should not be uploading their files at all: anyone
          handling medical images, legal exhibits, identity documents, client material under an
          agreement, or photographs of people who did not consent to a third party receiving them.
          For that work, “it is processed locally” is not a preference — it is the requirement.
        </p>
      </LegalSection>

      <LegalSection id="tools" title="The tools">
        <p>
          Every tool has a dedicated page explaining what it does, how it does it, and what it cannot
          do:
        </p>
        <div className="mt-6 space-y-5">
          {groups.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-2xs uppercase tracking-wider text-ink-muted">
                {group.category}
              </h3>
              <ul className="mt-2 space-y-1">
                {group.tools.map((tool) => (
                  <li key={tool.slug} className="text-sm">
                    <Link href={toolHref(tool.slug)} className="text-signal">
                      {tool.name}
                    </Link>
                    <span className="text-ink-muted"> — {tool.blurb}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </LegalSection>

      <LegalSection id="not" title="What this is not">
        <p>
          {BRAND} is not a photo editor. There are no filters, no retouching, no layers, no drawing
          tools and no AI features — no background removal, no upscaling, no generation. Those jobs
          want either a real editor or a server with a large model on it, and pretending otherwise
          would mean either doing them badly or sending your files away, which is the one thing this
          site exists to avoid.
        </p>
        <p>
          It is also not a storage service. It cannot recover images from an earlier visit. If
          you close the tab before downloading a result, the work is gone and has to be done again —
          a fair trade for a tool that never holds your files in the first place.
        </p>
      </LegalSection>

      <LegalSection id="cost" title="How it is paid for">
        <p>The site serves static pages, and your browser does the image processing. This keeps hosting costs low. You can use all 14 tools without a subscription, watermark or account.</p>
      </LegalSection>

      <LegalSection id="disclosure" title="Disclosure">
        <p>
          PixelEditor is an independent image utility. It has no role in reviewing applications.
          Check the current instructions on the website that will receive your photo.
          Meeting a file size limit alone does not guarantee acceptance.
        </p>
        <p>
          The tools process photos on your device. The host can still receive ordinary page
          requests. See our <Link href="/privacy/">Privacy Policy</Link>,{' '}
          <Link href="/terms/">Terms of Service</Link> and <Link href="/cookies/">Cookies and Browser Storage</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
