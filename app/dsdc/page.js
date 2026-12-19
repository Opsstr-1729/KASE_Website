import Link from 'next/link';
import { getContent, blocksFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import PmkvySubnav from '@/components/PmkvySubnav';
import Icon from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent(); const m = pageMeta(c, 'dsdc', 'District Skill Development Centres (DSDCs)');
  return { title: m.title, description: m.intro };
}
const SECTIONS = [['dsdc-about', 'About'], ['dsdc-activities', 'Key activities'], ['dsdc-partners', 'Industry partnerships'], ['dsdc-network', 'DSDC network'], ['dsdc-media', 'Photos & videos']];

export default async function DsdcPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'dsdc', 'District Skill Development Centres (DSDCs)');
  const b = (s) => blocksFor(c, 'dsdc', s);
  const about = b('about')[0], glance = b('glance'), acts = b('activities'), net = b('network');
  const pText = b('partners').find((x) => x.kind === 'text'), partners = b('partners').filter((x) => x.kind === 'partner');
  const media = c.gallery.filter((g) => /dsdc/i.test(`${g.title} ${g.description}`));
  return (
    <section className="view" id="v-dsdc">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <PmkvySubnav sections={SECTIONS} />
      <div className="wrap page-body stack-gap">
        <section id="dsdc-about" className="dsdc-top" aria-label="About DSDCs">
          {about && <div className="card panel-box prose" data-reveal=""><h2>{about.title}</h2><Html html={about.body_html} /></div>}
          <div className="dsdc-glance">
            {glance.map((g, i) => <div key={g.id} className="card stat" data-reveal="" style={{ '--i': i }}><b>{g.title}</b><span>{g.body_html}</span></div>)}
          </div>
        </section>

        <section id="dsdc-activities" className="card panel-box" aria-labelledby="dsdc-act-h" data-reveal="">
          <h2 id="dsdc-act-h">Key activities</h2>
          <p className="lede">DSDCs undertake various activities to promote skill development and employment opportunities, including:</p>
          <ul className="checks">{acts.map((a) => <li key={a.id}>{a.title}</li>)}</ul>
        </section>

        <section id="dsdc-partners" className="card panel-box" aria-labelledby="dsdc-p-h" data-reveal="">
          <h2 id="dsdc-p-h">{pText?.title || 'Industry partnerships'}</h2>
          {pText && <Html className="prose" html={pText.body_html} />}
          <ol className="dsdc-partners">
            {partners.map((p, i) => <li key={p.id}><span className="num" aria-hidden="true">{i + 1}</span><div><Html as="strong" html={p.title} /><Html as="p" html={p.body_html} /></div></li>)}
          </ol>
        </section>

        <section id="dsdc-network" className="card panel-box" aria-labelledby="dsdc-n-h" data-reveal="">
          <h2 id="dsdc-n-h">DSDC network</h2>
          <p className="lede">KASE presently has {net.length} DSDCs established across Keralam:</p>
          <div className="dsdc-cards">
            {net.map((n) => (
              <div key={n.id} className="dsdc-card">
                <span className="ico" aria-hidden="true"><Icon name="pin" size={20} /></span>
                <div><strong>{n.title}</strong><span>{n.body_html}</span></div>
                <span className="yr"><small>Est.</small>{n.badge}</span>
              </div>
            ))}
          </div>
          <p className="foot-note" style={{ marginTop: 16 }}>Courses offered and training capacity at each centre will be added here.</p>
        </section>

        <section id="dsdc-media" className="card panel-box" aria-labelledby="dsdc-m-h" data-reveal="">
          <h2 id="dsdc-m-h">Photos &amp; videos</h2>
          {media.length ? (
            <div className="gal-grid">{media.map((g) => <figure key={g.id} className="gal-item"><img src={g.media_url} alt={g.alt || g.title} loading="lazy" /><figcaption>{g.title}</figcaption></figure>)}</div>
          ) : <div className="empty"><Icon name="image" size={34} /><strong>Photos and videos of the centres will be published here.</strong><Link className="link-arrow" href="/gallery">Visit the gallery</Link></div>}
        </section>
      </div>
    </section>
  );
}
