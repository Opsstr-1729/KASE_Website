import Link from 'next/link';
import { getContent, blocksFor, pageMeta } from '@/lib/content';
import { Html } from '@/components/PageHero';
import PmkvySubnav from '@/components/PmkvySubnav';
import Icon from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  const m = pageMeta(c, 'indiaskills', 'IndiaSkills Kerala');
  return { title: m.title, description: m.intro };
}

const SECTIONS = [['is-overview', 'Overview'], ['is-2025', '2025–26 cycle'], ['is-2023', '2023–24 cycle'], ['is-medalists', 'Medalists 2023–24']];
const TIER = { gold: 'Gold', silver: 'Silver', bronze: 'Bronze', medallion: 'Medallion of Excellence' };
const ORDER = ['gold', 'silver', 'bronze', 'medallion'];

function Medals({ items }) {
  const groups = ORDER.map((t) => [t, items.filter((m) => m.badge === t)]).filter(([, l]) => l.length);
  return (
    <div className="medal-groups">
      {groups.map(([tier, list]) => (
        <div key={tier} className={`medal-group tier-${tier}`}>
          <h4><span className="medal-dot" aria-hidden="true" />{tier === 'medallion' ? 'Medallions of Excellence' : `${TIER[tier]} medal${list.length > 1 ? 's' : ''}`}</h4>
          <ul className="medal-list">
            {list.map((m, i) => (
              <li key={m.id} className="medal-card" data-reveal="" style={{ '--i': i % 4 }}>
                <span className="sr-only">{TIER[tier]}: </span>
                <strong>{m.title}</strong>
                <Html as="span" html={m.body_html} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default async function IndiaSkillsPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'indiaskills', 'IndiaSkills Kerala');
  const b = (s) => blocksFor(c, 'indiaskills', s);
  const logo = b('media').find((m) => m.kind === 'logo');
  const glance = b('glance'), overview = b('overview'), sz = b('sz25'), nat = b('nat25'), recap = b('recap23'), med23 = b('med23');
  const szText = sz.find((x) => x.kind === 'text');
  const szMedals = sz.filter((x) => x.kind === 'medal');
  const medallions = sz.find((x) => x.kind === 'medallions');
  const natText = nat.find((x) => x.kind === 'text');
  const results = nat.filter((x) => x.kind === 'result');
  const recapText = recap.find((x) => x.kind === 'text');
  const stages = recap.filter((x) => x.kind === 'stage');
  const facts = recap.filter((x) => x.kind === 'fact');

  return (
    <section className="view" id="v-indiaskills">
      <div className="page-hero">
        <div className="wrap is-hero">
          <div>
            <div className="crumbs"><Link href="/">Home</Link>{' › '}IndiaSkills</div>
            <h1>{meta.title}</h1>
            {meta.intro && <p>{meta.intro}</p>}
          </div>
          {logo?.body_html && <div className="is-logo"><img src={logo.body_html} alt={logo.title || 'IndiaSkills logo'} width={480} height={361} /></div>}
        </div>
      </div>
      <PmkvySubnav sections={SECTIONS} />

      <div className="wrap page-body stack-gap">
        <section id="is-overview" className="stack-gap" aria-label="Overview">
          {glance.length > 0 && (
            <div className="glance pmis-glance is-glance">
              {glance.map((s, i) => (
                <div key={s.id} className="card stat" data-reveal="" style={{ '--i': i }}>
                  <b>{s.title}</b><span>{s.body_html}</span>{s.badge && <small>{s.badge}</small>}
                </div>
              ))}
            </div>
          )}
          {overview.map((o) => (
            <div key={o.id} className="card panel-box prose" data-reveal=""><h2>{o.title}</h2><Html html={o.body_html} /></div>
          ))}
        </section>

        <section id="is-2025" className="card panel-box" aria-labelledby="is-2025-h" data-reveal="">
          <span className="is-cycle">IndiaSkills 2025–26</span>
          <h2 id="is-2025-h">South Zone &amp; national highlights</h2>
          {szText && <><h3><Html as="span" html={szText.title} /></h3><Html className="prose" html={szText.body_html} /></>}
          <Medals items={szMedals} />
          {medallions && (
            <div className="medal-group tier-medallion">
              <h4><span className="medal-dot" aria-hidden="true" />{medallions.title}</h4>
              <ul className="chips">{medallions.body_html.split('|').map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
          {natText && (
            <div className="is-national">
              <h3><Html as="span" html={natText.title} /></h3>
              <Html className="prose" html={natText.body_html} />
              <div className="is-results">
                {results.map((r) => (
                  <div key={r.id} className={`is-result ${r.badge}`}>
                    <span className="ico" aria-hidden="true"><Icon name={r.badge === 'world' ? 'globe' : 'trophy'} size={24} /></span>
                    <div><strong>{r.title}</strong><Html as="p" html={r.body_html} /></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section id="is-2023" className="card panel-box" aria-labelledby="is-2023-h" data-reveal="">
          <span className="is-cycle">IndiaSkills 2023–24</span>
          <h2 id="is-2023-h"><Html as="span" html={recapText?.title || 'State & national recap'} /></h2>
          {recapText && <Html className="prose" html={recapText.body_html} />}
          {stages.length > 0 && (
            <ol className="is-stages">
              {stages.map((s, i) => (
                <li key={s.id}><span className="num" aria-hidden="true">{i + 1}</span><strong>{s.title}</strong><span>{s.body_html}</span>{s.badge && <small>{s.badge}</small>}</li>
              ))}
            </ol>
          )}
          <div className="is-facts">
            {facts.map((f) => <div key={f.id} className="is-fact"><b>{f.title}</b><p>{f.body_html}</p></div>)}
          </div>
        </section>

        {med23.length > 0 && (
          <section id="is-medalists" className="card panel-box" aria-labelledby="is-med-h" data-reveal="">
            <span className="is-cycle">IndiaSkills 2023–24</span>
            <h2 id="is-med-h">National medalists from Keralam</h2>
            <Medals items={med23} />
          </section>
        )}

        <p className="foot-note">Want to host a competition venue or support Keralam's contestants? <Link href="/partner">Partner with KASE</Link>.</p>
      </div>
    </section>
  );
}
