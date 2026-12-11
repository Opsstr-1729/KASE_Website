import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import DocList from '@/components/DocList';
import DriveFolder from '@/components/DriveFolder';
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
      <div className="wrap page-body stack-gap">
        {c.settings.reports_drive_folder && (
          <DriveFolder link={c.settings.reports_drive_folder} title="Annual reports"
            lede="Click any report to open or download it. New reports appear here as soon as they are added to the folder." />
        )}
        {(items.length > 0 || !c.settings.reports_drive_folder) && (
          <DocList items={items} pendingLabel="Report file" emptyText="Reports will be listed here once they are uploaded." />
        )}
      </div>
    </section>
  );
}
