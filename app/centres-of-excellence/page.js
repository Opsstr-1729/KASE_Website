import { getContent, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import Tabs from '@/components/Tabs';
import SmartLink from '@/components/SmartLink';
import Icon, { Arrow } from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  return { title: pageMeta(c, 'centres-of-excellence', 'Our Centres of Excellence').title };
}

export default async function CentresPage() {
  const c = await getContent();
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
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body">
        {items.length
          ? <Tabs items={items} label="Centres of Excellence" queryParam="centre" panelClassName="card panel-box" />
          : <div className="empty"><Icon name="star" size={36} /><strong>Centres of Excellence will be listed here soon.</strong></div>}
      </div>
    </section>
  );
}
