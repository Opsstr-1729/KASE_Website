import Link from 'next/link';
import { getContent, blocksFor, pageMeta } from '@/lib/content';
import { Html } from '@/components/PageHero';
import PmkvySubnav from '@/components/PmkvySubnav';
import Icon from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  const m = pageMeta(c, 'ksid', 'Kerala State Institute of Design (KSID)');
  return { title: m.title, description: m.intro };
}

const SECTIONS = [['ksid-overview', 'Overview'], ['ksid-vision', 'Vision & mission'], ['ksid-campus', 'Campus & facilities'], ['ksid-highlights', 'Highlights'], ['ksid-contact', 'Contact']];
const DEFAULT_SITE = 'https://ksid.ac.in/';
const bare = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

function SiteButton({ href, label, light }) {
  return (
    <a className={`btn${light ? ' light' : ''}`} href={href} target="_blank" rel="noopener noreferrer">
      {label} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default async function KsidPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'ksid', 'Kerala State Institute of Design (KSID)');
  const b = (s) => blocksFor(c, 'ksid', s);
  const media = b('media');
  const hero = media.find((m) => m.kind === 'hero_image');
  const logo = media.find((m) => m.kind === 'logo');
  const link = media.find((m) => m.kind === 'link');
  const site = link?.badge || DEFAULT_SITE;
  const facts = b('facts'), overview = b('overview'), vision = b('vision'), mission = b('mission'),
    campus = b('campus'), facilities = b('facilities'), highlights = b('highlights'), contact = b('contact');
  const hText = highlights.find((h) => h.kind === 'text');
  const hItems = highlights.filter((h) => h.kind === 'item');
  const officials = contact.filter((x) => x.kind === 'official');
  const contactRow = (kind) => contact.find((x) => x.kind === kind);

  return (
    <section className="view" id="v-ksid">
      <div className="ksid-hero">
        {hero?.body_html && <img className="ksid-hero-img" src={hero.body_html} alt={hero.title || ''} />}
        <div className="ksid-hero-shade" aria-hidden="true" />
        <div className="wrap ksid-hero-inner">
          <div className="crumbs"><Link href="/">Home</Link>{' › '}KSID</div>
          {logo?.body_html && <div className="ksid-logo"><img src={logo.body_html} alt={logo.title || 'KSID logo'} width={393} height={78} /></div>}
          <h1>{meta.title}</h1>
          {meta.intro && <p>{meta.intro}</p>}
          <div className="hero-actions">
            <SiteButton href={site} label={link?.title || 'Visit the official KSID website'} light />
            <a className="btn ghost-light" href="#ksid-contact">Contact details</a>
          </div>
        </div>
      </div>
      <PmkvySubnav sections={SECTIONS} />

      <div className="wrap page-body stack-gap">
        <section id="ksid-overview" className="stack-gap" aria-label="Overview">
          {facts.length > 0 && (
            <div className="ksid-facts">
              {facts.map((f, i) => (
                <div key={f.id} className="card siic-fact" data-reveal="" style={{ '--i': i }}><span>{f.title}</span><strong>{f.body_html}</strong></div>
              ))}
            </div>
          )}
          {overview.map((o) => (
            <div key={o.id} className="card panel-box prose" data-reveal=""><h2>{o.title}</h2><Html html={o.body_html} /></div>
          ))}
        </section>

        {(vision.length > 0 || mission.length > 0) && (
          <section id="ksid-vision" className="ksid-vm" aria-label="Vision and mission">
            {vision.map((v) => (
              <div key={v.id} className="vmg ksid-vision" data-reveal=""><h3>{v.title}</h3><p>{v.body_html}</p></div>
            ))}
            {mission.length > 0 && (
              <div className="card panel-box" data-reveal="" style={{ '--i': 1 }}>
                <h2>Mission</h2>
                <p className="lede" style={{ marginBottom: 14 }}>KSID is committed to:</p>
                <ul className="checks">{mission.map((m) => <li key={m.id}>{m.title}</li>)}</ul>
              </div>
            )}
          </section>
        )}

        {(campus.length > 0 || facilities.length > 0) && (
          <section id="ksid-campus" className="card panel-box" data-reveal="" aria-labelledby="ksid-campus-h">
            {campus.map((x) => <div key={x.id}><h2 id="ksid-campus-h">{x.title}</h2><Html className="prose" html={x.body_html} /></div>)}
            <ul className="feature-list ksid-features">
              {facilities.map((f) => <li key={f.id}><strong>{f.title}</strong><span>{f.body_html}</span></li>)}
            </ul>
          </section>
        )}

        {(hText || hItems.length > 0) && (
          <section id="ksid-highlights" className="card panel-box" data-reveal="" aria-labelledby="ksid-h-h">
            <h2 id="ksid-h-h">{hText?.title || 'Highlights and achievements'}</h2>
            {hText && <Html className="prose" html={hText.body_html} />}
            {hItems.length > 0 && (
              <ul className="ksid-awards">
                {hItems.map((h) => <li key={h.id}><span className="ico" aria-hidden="true"><Icon name="trophy" size={22} /></span><span>{h.title}</span></li>)}
              </ul>
            )}
          </section>
        )}

        {contact.length > 0 && (
          <section id="ksid-contact" className="ksid-contact" aria-label="Contact and key details">
            <div className="card panel-box" data-reveal="">
              <h2>Contact</h2>
              <ul className="ksid-lines">
                {contactRow('address') && <li><Icon name="pin" size={18} stroke={1.8} /><span>{contactRow('address').body_html}</span></li>}
                {contactRow('phone') && <li><Icon name="phone" size={18} stroke={1.8} /><a href={`tel:${contactRow('phone').body_html.replace(/\s/g, '')}`}>{contactRow('phone').body_html}</a></li>}
                {contactRow('email') && <li><Icon name="mail" size={18} stroke={1.8} /><a href={`mailto:${contactRow('email').body_html}`}>{contactRow('email').body_html}</a></li>}
                {contactRow('website') && <li><Icon name="globe" size={18} stroke={1.8} /><a href={contactRow('website').body_html} target="_blank" rel="noopener noreferrer">{bare(contactRow('website').body_html)}</a></li>}
              </ul>
            </div>
            {officials.length > 0 && (
              <div className="card panel-box" data-reveal="" style={{ '--i': 1 }}>
                <h2>Key officials</h2>
                <ul className="ksid-officials">
                  {officials.map((o) => <li key={o.id}><strong>{o.title}</strong><span>{o.body_html}</span></li>)}
                </ul>
              </div>
            )}
          </section>
        )}

        <div className="callout" data-reveal="">
          <span className="dot" aria-hidden="true" />
          <p><strong>Admissions, programmes and campus news:</strong> visit the official KSID website at <a href={site} target="_blank" rel="noopener noreferrer">{bare(site)}</a>.</p>
          <SiteButton href={site} label="Visit KSID website" />
        </div>
      </div>
    </section>
  );
}
