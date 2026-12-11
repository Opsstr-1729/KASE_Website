import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import Notifications from '@/components/Notifications';

export const revalidate = 300;
export const metadata = { title: 'Notifications' };

export default async function NotificationsPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'notifications', 'Notifications');
  return (
    <section className="view" id="v-notifications">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body"><Notifications items={c.notifications} categories={c.settings.notification_categories || []} /></div>
    </section>
  );
}
