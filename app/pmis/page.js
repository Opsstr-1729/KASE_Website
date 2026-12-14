import Link from 'next/link';
import { getContent, blocksFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import PmkvySubnav from '@/components/PmkvySubnav';
import Icon, { Arrow } from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  const m = pageMeta(c, 'pmis', 'Prime Minister Internship Scheme (PMIS)');
  return { title: 'PMIS – Prime Minister Internship Scheme', description: m.intro };
}

const SECTIONS = [['pmis-overview', 'Overview'], ['pmis-benefits', 'Benefits'], ['pmis-eligibility', 'Eligibility'], ['pmis-apply', 'How to apply'], ['pmis-companies', 'For companies']];
const DEFAULT_PORTAL = 'https://pminternship.mca.gov.in/';

function PortalButton({ href, label = 'Apply on the official PMIS portal', light }) {
  return (
    <a className={`btn${light ? ' light' : ''}`} href={href} target="_blank" rel="noopener noreferrer">
      {label} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Features({ items }) {
  return (
    <ul className="feature-list">
      {items.map((f) => <li key={f.id}><strong>{f.title}</strong><span data-html="" dangerouslySetInnerHTML={{ __html: f.body_html }} /></li>)}
    </ul>
  );
}

export default async function PmisPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'pmis', 'Prime Minister Internship Scheme (PMIS)');
  const b = (s) => blocksFor(c, 'pmis', s);
  const portal = b('portal')[0];
  const portalUrl = portal?.badge || DEFAULT_PORTAL;
  const overview = b('overview'), glance = b('glance'), benefits = b('benefits'), elig = b('eligibility'),
    notElig = b('not_eligible'), steps = b('apply'), companies = b('companies');

  return (
    <section className="view" id="v-pmis">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro}>
        <div className="hero-actions"><PortalButton href={portalUrl} light /></div>
      </PageHero>
      <PmkvySubnav sections={SECTIONS} />
      <div className="wrap page-body stack-gap">
        {!overview.length && <div className="empty"><Icon name="case" size={36} /><strong>PMIS details will be published here soon.</strong></div>}

        <section id="pmis-overview" className="stack-gap" aria-labelledby="pmis-ov-h">
          {glance.length > 0 && (
            <div className="glance pmis-glance">
              {glance.map((s, i) => (
                <div key={s.id} className="card stat" data-reveal="" style={{ '--i': i }}>
                  <b>{s.title}</b><span>{s.body_html}</span>{s.badge && <small>{s.badge}</small>}
                </div>
              ))}
            </div>
          )}
          {overview.map((o) => (
            <div key={o.id} className="card panel-box prose" data-reveal="">
              <h2 id="pmis-ov-h">{o.title}</h2>
              <Html html={o.body_html} />
            </div>
          ))}
        </section>

        {benefits.length > 0 && (
          <section id="pmis-benefits" className="card panel-box" aria-labelledby="pmis-ben-h" data-reveal="">
            <h2 id="pmis-ben-h">Key highlights and benefits</h2>
            <Features items={benefits} />
          </section>
        )}

        {(elig.length > 0 || notElig.length > 0) && (
          <section id="pmis-eligibility" className="pmis-cols" aria-label="Eligibility">
            {elig.length > 0 && (
              <div className="card panel-box" data-reveal="">
                <h2>Who can apply</h2>
                <Features items={elig} />
              </div>
            )}
            {notElig.length > 0 && (
              <div className="card panel-box pmis-not" data-reveal="" style={{ '--i': 1 }}>
                <h2>Who is not eligible</h2>
                <ul className="crosses">{notElig.map((n) => <li key={n.id}>{n.title}</li>)}</ul>
              </div>
            )}
          </section>
        )}

        {steps.length > 0 && (
          <section id="pmis-apply" className="card panel-box" aria-labelledby="pmis-apply-h" data-reveal="">
            <div className="pmis-head"><h2 id="pmis-apply-h">How to apply</h2><PortalButton href={portalUrl} label="Go to the PMIS portal" /></div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.id}><span className="num" aria-hidden="true">{i + 1}</span><div><strong>{s.title}</strong><span data-html="" dangerouslySetInnerHTML={{ __html: s.body_html }} /></div></li>
              ))}
            </ol>
          </section>
        )}

        {companies.length > 0 && (
          <section id="pmis-companies" className="card panel-box" aria-labelledby="pmis-co-h" data-reveal="">
            <h2 id="pmis-co-h">For partner companies and industry</h2>
            <Features items={companies} />
          </section>
        )}

        <div className="callout" data-reveal="">
          <span className="dot" aria-hidden="true" />
          <p><strong>{portal?.title || 'Official PMIS portal'}:</strong> {portal?.body_html || 'Register, browse internships and apply.'} <a href={portalUrl} target="_blank" rel="noopener noreferrer">{portalUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></p>
          <PortalButton href={portalUrl} label="Visit portal" />
        </div>
        <p className="foot-note">Companies and institutions in Keralam that want to take part can also <Link href="/partner">contact KASE</Link>.</p>
      </div>
    </section>
  );
}
