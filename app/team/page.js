import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import TeamBrowser from '@/components/TeamBrowser';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  return { title: pageMeta(c, 'team', 'Our Team').title };
}

export default async function TeamPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'team', 'Our Team');
  return (
    <section className="view" id="v-team">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body"><TeamBrowser groups={c.teamGroups} /></div>
    </section>
  );
}
