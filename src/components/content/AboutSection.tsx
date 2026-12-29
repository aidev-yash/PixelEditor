import Link from 'next/link';
import { BRAND } from '@/lib/site';
import { Reveal } from './Reveal';

/**
 * Short "about us" block that closes every tool page. The full story lives at
 * /about/ — this is the summary plus the link the page-structure spec requires.
 */
export function AboutSection({ delay = 0 }: { delay?: number }) {
  return (
    <Reveal delay={delay}>
      <section id="about-us" className="border-t border-rule pt-8">
        <p className="mb-2 font-mono text-2xs uppercase tracking-wider text-ink-muted">
          About us
        </p>
        <h2 className="font-display text-2xl leading-tight text-ink">Who builds {BRAND}</h2>
        <div className="prose-editorial mt-4 text-ink">
          <p>
            {BRAND} offers 14 free image tools without accounts or watermarks.{' '}
            <Link href="/about/" className="text-signal underline underline-offset-2">
              How the tools work and who maintains them
            </Link>
          </p>
        </div>
      </section>
    </Reveal>
  );
}
