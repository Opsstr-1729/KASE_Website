import Link from 'next/link';
import { getContent, blocksFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import Icon from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent(); const m = pageMeta(c, 'rti', 'RTI & statutory disclosures');
  return { title: m.title, description: m.intro };
}
export default async function RtiPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'rti', 'RTI & statutory disclosures');
  const intro = blocksFor(c, 'rti', 'intro')[0];
  const docs = blocksFor(c, 'rti', 'docs');
  return (
    <section className="view" id="v-rti">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body stack-gap">
        <section className="card panel-box" aria-labelledby="rti-off-h" data-reveal="">
          <h2 id="rti-off-h">RTI officers</h2>
          {intro && <Html className="prose" html={intro.body_html} />}
          <div className="rti-officers">
            {c.rti.map((r) => (
              <div key={r.id} className="rti-officer">
                <span className="role">{r.role}</span>
                <strong>{r.name}</strong>
                {r.designation && <span>{r.designation}</span>}
                <span className="lines">
                  {r.email && <a href={`mailto:${r.email}`}><Icon name="mail" size={16} stroke={1.8} /> {r.email}</a>}
                  {r.phone && <a href={`tel:${r.phone.replace(/\s/g, '')}`}><Icon name="phone" size={16} stroke={1.8} /> {r.phone}</a>}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="card panel-box" aria-labelledby="rti-docs-h" data-reveal="">
          <h2 id="rti-docs-h">Disclosures and statutory documents</h2>
          <ul className="doc-rows">
            {docs.map((d) => {
              const ext = /^https?:|\.pdf$/i.test(d.badge || ''); const pdf = /\.pdf$/i.test(d.badge || '');
              const body = <><Icon name="doc" size={22} /><span><strong>{d.title}</strong><small>{d.body_html}</small></span></>;
              return (
                <li key={d.id}>
                  {!d.badge ? <div className="doc-row pending">{body}<em>To be published</em></div>
                    : ext ? <a className="doc-row" href={d.badge} target="_blank" rel="noopener noreferrer">{body}<em>{pdf ? 'Open PDF' : 'Open'} ↗<span className="sr-only"> (opens in a new tab)</span></em></a>
                      : <Link className="doc-row" href={d.badge}>{body}<em>View →</em></Link>}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </section>
  );
}
