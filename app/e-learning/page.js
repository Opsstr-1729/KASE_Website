import { getContent, blocksFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import PortalList from '@/components/PortalList';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent(); const m = pageMeta(c, 'e-learning', 'E-Learning');
  return { title: m.title, description: m.intro };
}
export default async function ELearningPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'e-learning', 'E-Learning');
  const intro = blocksFor(c, 'e-learning', 'intro')[0];
  return (
    <section className="view" id="v-elearning">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body stack-gap">
        {intro && <div className="callout" data-reveal=""><span className="dot" aria-hidden="true" /><Html html={intro.body_html} /></div>}
        <PortalList items={blocksFor(c, 'e-learning', 'portals')} icon="book" />
      </div>
    </section>
  );
}
