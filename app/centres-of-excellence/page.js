import { getContent, pageMeta } from '@/lib/content';
import CentresView from '@/components/CentresView';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  return { title: pageMeta(c, 'centres-of-excellence', 'Our Centres of Excellence').title };
}

export default async function CentresPage() {
  const c = await getContent();
  return <CentresView c={c} />;
}
