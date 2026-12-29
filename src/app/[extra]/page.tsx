import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Section } from '@/components/content/Section';
import { ToolPage } from '@/components/content/ToolPage';
import { CompressorTool } from '@/components/tools/CompressorTool';
import { FormTool } from '@/components/tools/FormTool';
import { PrintTool } from '@/components/tools/PrintTool';
import { extraLabels, extraLinks, extraSlug, type ParentTool } from '@/lib/extra-links';
import { articles, type Article } from '@/lib/extra-articles';
import { getTool, HUNDRED_KB, type ToolMeta } from '@/lib/tools';
import { toolMetadata } from '@/lib/seo';

const pages = (Object.keys(extraLinks) as ParentTool[]).flatMap(parent =>
  extraLinks[parent].map(title => ({ parent, title, slug: extraSlug(title) }))
).filter(item => item.slug !== HUNDRED_KB.slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(({ slug }) => ({ extra: slug }));
}

type Props = { params: { extra: string } };

function lookup(slug: string) {
  const entry = pages.find(page => page.slug === slug);
  if (!entry || entry.title === 'Compress Image to 100KB') notFound();
  const { title, parent } = entry;
  const article: Article = articles[title];
  const { deck, description } = article;
  const tool = getTool(parent);
  const meta: ToolMeta = {
    slug, name: title, h1: title, deck, description, blurb: deck,
    title: (article.searchTitle ?? title) + ' | PixelEditor',
    category: tool.category, related: [parent, ...tool.related.slice(0, 3)],
  };
  return { article, meta, parent };
}

export function generateMetadata({ params }: Props) {
  return toolMetadata(lookup(params.extra).meta);
}

// Related limits are regular HTML links even before an image is selected.
const limits = extraLinks['image-compressor'].filter(title =>
  title === 'Compress Image to 100KB' || 'limit' in articles[title]
);

export default function ExtraPage({ params }: Props) {
  const { article: a, meta, parent } = lookup(params.extra);
  const index = limits.findIndex(title => extraSlug(title) === meta.slug);
  const relatedLimits = index >= 0 ? limits.filter((title, i) =>
    Math.abs(i - index) === 1 && title !== a.link
  ) : [];
  const workspace = 'limit' in a ? <CompressorTool limitKb={a.limit} />
    : 'presets' in a ? <FormTool presets={a.presets} /> : <PrintTool mode={a.print} />;
  return (
    <ToolPage slug={meta.slug} meta={meta} parentSlug={parent} workspace={workspace}
      features={['Local processing', a.deck]} faq={a.qa.map(([q, answer]) => ({ q, a: answer }))}>
      <Section id="guide" eyebrow="Practical guide" title={a.heading}>
        <p>{a.guide}</p>
        <p>{a.advice}</p>
        {'print' in a && a.print === 'standard' && (
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left font-medium">Common portrait prints at 300 PPI</caption>
            <thead><tr><th scope="col">Inches</th><th scope="col">Centimetres</th><th scope="col">Pixels</th></tr></thead>
            <tbody>
              {[[2, 2], [2, 3], [4, 6], [5, 7], [8, 10], [8, 12], [11, 14]].map(([w, h]) => (
                <tr key={w + '-' + h} className="border-t border-rule">
                  <th scope="row" className="py-2">{w} × {h}</th>
                  <td>{(w * 2.54).toFixed(2)} × {(h * 2.54).toFixed(2)}</td>
                  <td>{w * 300} × {h * 300}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {a.sources && <p>Check the original guidance before applying. {a.sources.map(([label, href]) =>
          <span key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a>{' '}</span>)}</p>}
      </Section>
      <Section id="example" eyebrow="Example" title={a.exampleTitle}>
        <p>{a.example}</p>
        <p>{a.next} <Link href={'/' + extraSlug(a.link) + '/'}>{a.link}</Link></p>
        {relatedLimits.length > 0 && (
          <p>Need a different file limit? {relatedLimits.map((title, i) => (
            <span key={title}>{i > 0 && ' or '}<Link href={'/' + extraSlug(title) + '/'}>{extraLabels[title]}</Link></span>
          ))}</p>
        )}
        {meta.slug === 'create-passport-size-photo' && (
          <p>For a Singapore visa application, check the <Link href="/singapore-visa-photo-size/">Singapore visa photo size</Link> for your submission method.</p>
        )}
      </Section>
    </ToolPage>
  );
}
