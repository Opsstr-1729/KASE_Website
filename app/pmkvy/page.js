import { getContent, blocksFor, statsFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import Tabs from '@/components/Tabs';
import Link from 'next/link';
import { Arrow, Chevron } from '@/components/Icon';
import PmkvySubnav from '@/components/PmkvySubnav';
import SectorTable from '@/components/SectorTable';
import { inr } from '@/lib/util';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  return { title: 'PMKVY', description: pageMeta(c, 'pmkvy', 'PMKVY').intro };
}

const SECTIONS = [['pm-glance', 'At a glance'], ['pm-about', 'About the scheme'], ['pm-kerala', 'Implementation in Keralam'], ['pm-sectors', 'Sectors'], ['pm-stats', 'Statistics']];

function Accordion({ b }) {
  return (
    <details className="acc" open={b.is_open}>
      <summary><span className="title">{b.title}</span>{b.badge && <span className="count">{b.badge}</span>}<Chevron /></summary>
      <Html className="acc-body prose" html={b.body_html} />
    </details>
  );
}

export default async function PmkvyPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'pmkvy', 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)');
  const glance = statsFor(c, 'pmkvy', 'glance');
  const alloc = statsFor(c, 'pmkvy', 'allocation');
  const callout = blocksFor(c, 'pmkvy', 'glance').find((b) => b.kind === 'callout');
  const about = blocksFor(c, 'pmkvy', 'about');
  const kerala = blocksFor(c, 'pmkvy', 'kerala');
  const sectors = blocksFor(c, 'pmkvy', 'sectors');
  const stats = blocksFor(c, 'pmkvy', 'stats');
  const statText = stats.find((b) => b.kind === 'text');
  const tabs = stats.filter((b) => b.kind === 'tab').map((b) => ({
    id: `st-${b.id}`,
    label: b.title,
    content: b.body_html.includes('{{sector_table}}')
      ? <SectorTable sectors={c.sectors} districts={c.settings.form_options?.districts || []} />
      : <Html html={b.body_html} />,
  }));
  const keralaText = kerala.find((b) => b.kind === 'text');
  const keralaAfter = kerala.find((b) => b.kind === 'text_after');
  const sectorText = sectors.find((b) => b.kind === 'text');
  const sectorNote = sectors.find((b) => b.kind === 'note');

  return (
    <section className="view" id="v-pmkvy">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <PmkvySubnav sections={SECTIONS} />
      <div className="wrap page-body stack-gap">
        <section id="pm-glance" aria-labelledby="glance-h" data-reveal="">
          <h2 id="glance-h" style={{ margin: '0 0 18px', fontSize: 'clamp(26px,2.6vw,34px)' }}>PMKVY in Keralam at a glance</h2>
          <div className="glance">
            {glance.map((s) => (
              <div key={s.id} className="card stat">
                <b data-count={s.value} data-suffix={s.suffix || ''}>{inr(s.value)}{s.suffix}</b>
                <span>{s.label}</span>{s.note && <small>{s.note}</small>}
              </div>
            ))}
          </div>
          {callout && (
            <div className="callout"><span className="dot" aria-hidden="true" />
              <p><strong>{callout.title}:</strong> <span data-html="" dangerouslySetInnerHTML={{ __html: callout.body_html }} /></p>
              <Link className="btn" href="/partner">Enquire now <Arrow size={16} className="arr" /></Link>
            </div>
          )}
        </section>

        <section className="card panel-box" id="pm-about" aria-labelledby="pmabout-h" data-reveal="">
          {about.filter((b) => b.kind === 'text').map((b) => (
            <div key={b.id}><h2 id="pmabout-h">{b.title}</h2><Html className="prose" html={b.body_html} /></div>
          ))}
          {about.filter((b) => b.kind === 'accordion').map((b) => <Accordion key={b.id} b={b} />)}
        </section>

        <section className="card panel-box" id="pm-kerala" aria-labelledby="pmk-h" data-reveal="">
          <h2 id="pmk-h">{keralaText?.title || 'Implementation in Keralam'}</h2>
          {keralaText && <Html className="prose" html={keralaText.body_html} />}
          {alloc.length > 0 && (
            <div className="alloc">
              {alloc.map((s) => <div key={s.id}><b data-count={s.value}>{inr(s.value)}</b><span>{s.label}</span></div>)}
            </div>
          )}
          {keralaAfter && <Html className="prose" html={keralaAfter.body_html} />}
          {kerala.filter((b) => b.kind === 'accordion').map((b) => <Accordion key={b.id} b={b} />)}
        </section>

        <section className="card panel-box" id="pm-sectors" aria-labelledby="sec-h" data-reveal="">
          <h2 id="sec-h">{sectorText?.title || 'Training sectors and job roles'}</h2>
          {sectorText && <Html className="lede" html={sectorText.body_html} />}
          <div className="sector-chips">{(c.settings.pmkvy_sector_list || []).map((s) => <span key={s} className="tag-soft">{s}</span>)}</div>
          {sectorNote && <Html as="p" className="foot-note" html={sectorNote.body_html} />}
        </section>

        <section className="card panel-box" id="pm-stats" aria-labelledby="stats-h" data-reveal="">
          <h2 id="stats-h">{statText?.title || 'Implementation statistics – Keralam'}</h2>
          {statText && <Html className="lede" style={{ marginBottom: 18 }} html={statText.body_html} />}
          {tabs.length > 0 && <Tabs items={tabs} label="Statistics" />}
        </section>
      </div>
    </section>
  );
}
