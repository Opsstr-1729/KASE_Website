import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import { BoardFilter } from '@/components/Board';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  return { title: pageMeta(c, 'board', 'Our Board of Directors').title };
}

export default async function BoardPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'board', 'Our Board of Directors');
  return (
    <section className="view" id="v-board">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body">
        <BoardFilter board={c.board} groups={c.settings.board_groups} />
      </div>
    </section>
  );
}
