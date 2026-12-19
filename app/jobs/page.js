import { getContent, blocksFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import PortalList from '@/components/PortalList';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent(); const m = pageMeta(c, 'jobs', 'Jobs & vacancies');
  return { title: m.title, description: m.intro };
}
export default async function JobsPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'jobs', 'Jobs & vacancies');
  const intro = blocksFor(c, 'jobs', 'intro')[0];
  return (
    <section className="view" id="v-jobs">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body stack-gap">
        {intro && <div className="callout" data-reveal=""><span className="dot" aria-hidden="true" /><Html html={intro.body_html} /></div>}
        <PortalList items={blocksFor(c, 'jobs', 'portals')} icon="case" />
      </div>
    </section>
  );
}
