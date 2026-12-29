import Link from 'next/link';
import { BRAND } from '@/lib/site';
import { toolHref, toolsByCategory } from '@/lib/tools';

export function SiteFooter() {
  const groups = toolsByCategory();

  return (
    <footer className="mt-20 border-t border-rule bg-surface">
      <div className="mx-auto max-w-shell px-[var(--shell-x)] py-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icon-96.png"
                alt={`${BRAND} Logo`}
                width={24}
                height={24}
                className="h-6 w-6 rounded-sm object-contain"
              />
              <p className="font-display text-xl">{BRAND}</p>
            </div>
            <p className="mt-3 max-w-[38ch] text-sm text-ink-muted">
              Image tools that do their work in your browser. No accounts, no watermarks, and no
              upload step before you can use them.
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              Support:{' '}
              <a
                href="mailto:support@mrmanager.me"
                className="break-words py-2 text-ink underline decoration-rule underline-offset-4 hover:text-signal hover:decoration-signal"
              >
                support@mrmanager.me
              </a>
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.category}>
                <h2 className="mb-3 font-mono text-2xs uppercase tracking-wider text-ink-muted">
                  {group.category}
                </h2>
                <ul className="space-y-2">
                  {group.tools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={toolHref(tool.slug)}
                        className="text-sm text-ink transition-colors hover:text-signal"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5 text-sm text-ink-muted">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
            <Link className="py-3 hover:text-ink" href="/about/">About us</Link>
            <Link className="py-3 hover:text-ink" href="/terms/">Terms</Link>
            <Link className="py-3 hover:text-ink" href="/privacy/">Privacy</Link>
            <Link className="py-3 hover:text-ink" href="/cookies/">Cookies</Link>
          </nav>
          <p>Built by <a href="https://mrmanager.me/" className="py-3 underline underline-offset-4 hover:text-ink">MrManager</a></p>
        </div>
      </div>
    </footer>
  );
}
