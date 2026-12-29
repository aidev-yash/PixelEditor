import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, LegalSection, type LegalTocItem } from '@/components/content/LegalPage';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { BRAND, CONTENT_LAST_MODIFIED } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Cookie & Browser Storage Policy | PixelEditor',
  description: 'See how PixelEditor remembers your light or dark theme in browser storage, how to reset it and how this differs from cookies.',
  path: '/cookies/',
});

const TOC: LegalTocItem[] = [
  { id: 'position', title: 'What PixelEditor saves' },
  { id: 'what-are-cookies', title: 'Cookies and local storage' },
  { id: 'why-none', title: 'How editing works without cookies' },
  { id: 'storage', title: 'How do I clear my saved theme?' },
  { id: 'analytics', title: 'Analytics and tracking' },
  { id: 'third-parties', title: 'Third-party cookies' },
  { id: 'cache', title: 'Cache and browsing history' },
  { id: 'downloads', title: 'Files you download' },
  { id: 'no-banner', title: 'What the theme switch does' },
  { id: 'control', title: 'Check storage in your browser' },
  { id: 'changes', title: 'Changes to storage' },
  { id: 'related', title: 'Related pages' },
];

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookies and Browser Storage"
      deck="How to check the data kept in your browser, change your theme and clear your preference."
      path="/cookies/"
      toc={TOC}
      jsonLd={[
        webPageJsonLd({
          name: 'Cookies and Browser Storage',
          description: 'See how PixelEditor remembers your light or dark theme in browser storage, how to reset it and how this differs from cookies.',
          path: '/cookies/',
          dateModified: CONTENT_LAST_MODIFIED,
        }),
      ]}
    >
      <LegalSection id="position" title="What PixelEditor saves">
        <p>The tools use no cookies for editing or analytics. If you choose a theme, the browser can save that one display preference on your device.</p>
      </LegalSection>

      <LegalSection id="what-are-cookies" title="Cookies and local storage">
        <p>A browser can send cookies back to a website with a request. Local storage works differently. The theme switch reads the preference in your browser without sending it to PixelEditor.</p>
      </LegalSection>

      <LegalSection id="why-none" title="How editing works without cookies">
        <p>Open a tool and choose an image. The tool processes it in memory, with no account or server session. It does not save a list of photos or keep your editing settings between visits.</p>
      </LegalSection>

      <LegalSection id="storage" title="How do I clear my saved theme?">
        <p>Light mode is the default. When you use the theme switch, PixelEditor saves <code>light</code> or <code>dark</code> under <code>pixeleditor.theme</code> in local storage. This choice applies to the site in the same browser profile, including other open tabs.</p>
        <p>To change the theme, use the switch in the header. To remove the saved choice, open your browser’s site settings, find this site, clear its stored data and reload. Clearing site data may also remove other data for this site. Files already downloaded stay on your device.</p>
        <p>If storage is blocked, you can still switch themes on the open page. Your choice may reset when you reload. The tools do not store image data in local storage, session storage or IndexedDB.</p>
      </LegalSection>

      <LegalSection id="analytics" title="Analytics and tracking">
        <p>PixelEditor does not use analytics scripts, advertising tags or session recordings. The host can receive requests for site files. Read <Link href="/privacy/#hosting">what the web host can see</Link>.</p>
      </LegalSection>

      <LegalSection id="third-parties" title="Third-party cookies">
        <p>
          Third-party cookies are usually set by embedded content: advertising networks, social
          buttons, embedded videos, chat widgets, hosted fonts and CAPTCHAs. This site embeds none of
          those.
        </p>
        <p>
          Fonts are self-hosted, so no font provider is contacted when you open a page. The
          image-metadata and ZIP libraries the tools use are bundled into the site and loaded from
          this site’s own address when a tool first needs them — not fetched from anyone else’s
          content delivery network. Loading any page here produces no request to a third-party
          domain, which is the reason there are no third-party cookies to describe.
        </p>
      </LegalSection>

      <LegalSection id="cache" title="Cache and browsing history">
        <p>Your browser may cache site files such as fonts and stylesheets. It may also keep visited URLs in its history. The editor does not add your photos to that cache. Use your browser settings to manage cache and history.</p>
      </LegalSection>

      <LegalSection id="downloads" title="Files you download">
        <p>
          When you download a processed image or a ZIP archive, your browser saves it where it saves
          downloads. That file is then an ordinary file on your device, under your control and
          outside the scope of this site. If you were processing something sensitive, remember that
          the downloaded copy stays in your downloads folder until you move or delete it.
        </p>
      </LegalSection>

      <LegalSection id="no-banner" title="What the theme switch does">
        <p>The theme switch only changes the colours of this site. It does not activate tracking or advertising.</p>
      </LegalSection>

      <LegalSection id="control" title="Check storage in your browser">
        <p>In your browser’s developer tools, open Application or Storage. Look at Local Storage for this site, then change the theme. The saved value should update if storage is available. The Cookies panel lists cookies separately.</p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to storage">
        <p>We will update this page and its revision date if PixelEditor changes what it saves or how it uses that data.</p>
      </LegalSection>

      <LegalSection id="related" title="Related pages">
        <p>
          See <Link href="/about/">About {BRAND}</Link>, <Link href="/terms/">Terms</Link>, <Link href="/privacy/">Privacy</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
