import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import DocList from '@/components/DocList';
import { byDateDesc } from '@/lib/util';

export const revalidate = 300;
export const metadata = { title: 'Reports' };

export default async function ReportsPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'reports', 'Reports');
  const items = c.publications.filter((p) => p.kind === 'report').sort(byDateDesc);
  return (
    <section className="view" id="v-reports">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body"><DocList items={items} pendingLabel="Reports file" emptyText="Reports will be listed here once they are uploaded." /></div>
    </section>
  );
}
