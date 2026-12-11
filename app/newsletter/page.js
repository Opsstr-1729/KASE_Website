import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import DocList from '@/components/DocList';
import DriveFolder from '@/components/DriveFolder';
import { byDateDesc } from '@/lib/util';

export const revalidate = 300;
export const metadata = { title: 'Newsletter' };

export default async function NewsletterPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'newsletter', 'Newsletter');
  const items = c.publications.filter((p) => p.kind === 'newsletter').sort(byDateDesc);
  return (
    <section className="view" id="v-newsletter">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body stack-gap">
        {c.settings.newsletter_drive_folder && <DriveFolder link={c.settings.newsletter_drive_folder} title="Newsletter archive" groupByYear
          lede="Latest issue first. Click any issue to open or download it." />}
        {(items.length > 0 || !c.settings.newsletter_drive_folder) && (
          <DocList items={items} pendingLabel="Newsletter file" emptyText="Newsletter issues will be listed here once they are uploaded." />
        )}
      </div>
    </section>
  );
}
