import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
import CentresView from '@/components/CentresView';

// One address per centre, e.g. /centres-of-excellence/iiic – opens that centre's tab.
export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const c = await getContent();
  return c.centres.map((ce) => ({ centre: ce.slug }));
}

export async function generateMetadata({ params }) {
  const { centre } = await params;
  const c = await getContent();
  const ce = c.centres.find((x) => x.slug === centre);
  return { title: ce ? `${ce.name} – Centre of Excellence` : 'Centre of Excellence' };
}

export default async function CentrePage({ params }) {
  const { centre } = await params;
  const c = await getContent();
  if (!c.centres.some((x) => x.slug === centre)) notFound();
  return <CentresView c={c} initial={centre} />;
}
