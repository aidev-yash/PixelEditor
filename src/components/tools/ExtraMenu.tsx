import { extraLabels, extraLinks, extraSlug, type ParentTool } from '@/lib/extra-links';

export function ExtraMenu({ parent }: { parent: ParentTool }) {
  return (
    <details className="extra-menu">
      <summary>Extra</summary>
      <nav aria-label="Extra tools and guides">
        <p className="mb-2 text-xs text-ink-muted">Opens in a new tab. Your photo stays here.</p>
        <div className={parent === 'image-compressor' ? 'extra-grid size-grid' : 'extra-grid'}>
          {extraLinks[parent].map(title => (
            <a key={title} href={'/' + extraSlug(title) + '/'} target="_blank" rel="noopener"
              aria-label={extraLabels[title] + ' — ' + title}>
              {extraLabels[title]}
            </a>
          ))}
        </div>
      </nav>
    </details>
  );
}
