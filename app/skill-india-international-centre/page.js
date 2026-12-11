import Link from 'next/link';
import { getContent, blocksFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import Icon, { Arrow } from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  const m = pageMeta(c, 'skill-india-international-centre', 'Skill India International Centre');
  return { title: m.title, description: m.intro };
}

export default async function SiicPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'skill-india-international-centre', 'Skill India International Centre');
  const status = blocksFor(c, 'siic', 'overview').find((b) => b.kind === 'status');
  const facts = blocksFor(c, 'siic', 'facts');
  const about = blocksFor(c, 'siic', 'about');
  const activities = blocksFor(c, 'siic', 'activities');
  const partners = blocksFor(c, 'siic', 'partners');
  const empty = !facts.length && !about.length;

  return (
    <section className="view" id="v-siic">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro}>
        {status && <p className="siic-status"><span className="siic-dot" aria-hidden="true" />{status.title}{status.body_html ? ` · ${status.body_html}` : ''}</p>}
      </PageHero>
      <div className="wrap page-body stack-gap">
        {empty && <div className="empty"><Icon name="globe" size={36} /><strong>Details of the Skill India International Centre will be published here soon.</strong></div>}

        {facts.length > 0 && (
          <div className="siic-facts">
            {facts.map((f, i) => (
              <div key={f.id} className="card siic-fact" data-reveal="" style={{ '--i': i }}>
                <span>{f.title}</span><strong>{f.body_html}</strong>
              </div>
            ))}
          </div>
        )}

        {about.map((b) => (
          <section key={b.id} className="card panel-box prose" data-reveal="">
            {b.title && <h2>{b.title}</h2>}
            <Html html={b.body_html} />
          </section>
        ))}

        {(activities.length > 0 || partners.length > 0) && (
          <div className="siic-cols">
            {activities.length > 0 && (
              <section className="card panel-box" data-reveal="">
                <h2>What the Centre will do</h2>
                <ul className="checks">{activities.map((a) => <li key={a.id}>{a.title}</li>)}</ul>
              </section>
            )}
            {partners.length > 0 && (
              <section className="card panel-box" data-reveal="" style={{ '--i': 1 }}>
                <h2>Working with</h2>
                <ul className="chips siic-chips">{partners.map((p) => <li key={p.id} className="tag-soft">{p.title}</li>)}</ul>
              </section>
            )}
          </div>
        )}

        {!empty && (
          <div className="callout" data-reveal="">
            <span className="dot" aria-hidden="true" />
            <p><strong>Interested in international skilling?</strong> Employers, industry partners and institutions can register their interest with KASE.</p>
            <Link className="btn" href="/partner">Partner with us <Arrow size={16} className="arr" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
