import { pageMeta } from '@/lib/content';
import { Html } from '@/components/PageHero';
import Tabs from '@/components/Tabs';
import CoeHeroPhoto from '@/components/CoeHeroPhoto';
import Link from 'next/link';
import SmartLink from '@/components/SmartLink';
import Icon, { Arrow } from '@/components/Icon';

/** Centres of Excellence page body; `initial` selects a centre's tab (from /centres-of-excellence/[centre]). */
export default function CentresView({ c, initial }) {
  const meta = pageMeta(c, 'centres-of-excellence', 'Our Centres of Excellence');
  const items = c.centres.map((ce) => ({
    id: ce.slug,
    label: ce.tab_label,
    content: (
      <div className="coe-detail">
        <div className="logo-box">
          {ce.logo_url && <img src={ce.logo_url} alt={`${ce.tab_label} logo`} />}
          {ce.location && <span className="tag-soft">{ce.location}</span>}
        </div>
        <div className="prose">
          <h2>{ce.name}</h2>
          {ce.facts?.length > 0 && <ul className="facts">{ce.facts.map((f) => <li key={f} className="tag-soft">{f}</li>)}</ul>}
          <Html html={ce.body_html} />
          {ce.cta_url && <p><SmartLink className="btn" href={ce.cta_url}>{ce.cta_label || 'Learn more'} <Arrow size={16} className="arr" /></SmartLink></p>}
        </div>
      </div>
    ),
  }));
  return (
    <section className="view" id="v-centres-of-excellence">
      <div className="page-hero coe-photo-hero">
        <CoeHeroPhoto initial={initial || c.centres[0]?.slug}
          photos={c.centres.filter((ce) => ce.hero_url).map((ce) => ({ slug: ce.slug, url: ce.hero_url, alt: `${ce.name} campus${ce.location ? `, ${ce.location}` : ''}` }))} />
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link>{' › '}{meta.parent || meta.title}</div>
          <h1>{meta.title}</h1>
          {meta.intro && <p>{meta.intro}</p>}
        </div>
      </div>
      <div className="wrap page-body">
        {items.length
          ? <Tabs key={initial || 'all'} items={items} initial={initial} label="Centres of Excellence" queryParam="centre" basePath="/centres-of-excellence" panelClassName="card panel-box" />
          : <div className="empty"><Icon name="star" size={36} /><strong>Centres of Excellence will be listed here soon.</strong></div>}
      </div>
    </section>
  );
}
