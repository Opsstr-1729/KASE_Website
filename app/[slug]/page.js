import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
import PageHero from '@/components/PageHero';
import Icon from '@/components/Icon';

// Pages marked "coming_soon" in the pages table, e.g. /gallery, /blog.
export const revalidate = 300;
export const dynamicParams = true;

// Addresses that have their own dedicated page – never handled here.
const DEDICATED = new Set(['about', 'board', 'team', 'centres-of-excellence', 'pmkvy', 'notifications', 'newsletter', 'reports', 'partner', 'skill-india-international-centre', 'pmis', 'ksid', 'indiaskills', 'dsdc', 'jobs', 'e-learning', 'rti', 'gallery', 'blog']);

export async function generateStaticParams() {
  const c = await getContent();
  return Object.values(c.pages).filter((p) => p.coming_soon && !DEDICATED.has(p.slug)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = await getContent();
  return { title: c.pages[slug]?.title || 'Page not found' };
}

export default async function SoonPage({ params }) {
  const { slug } = await params;
  const c = await getContent();
  const page = c.pages[slug];
  if (!page || !page.coming_soon || DEDICATED.has(slug)) notFound();
  return (
    <section className="view" id="v-soon">
      <PageHero title={page.title} parent={page.parent} intro={page.intro} />
      <div className="wrap page-body">
        <section className="card soon">
          <div className="ico"><Icon name="clock" size={40} /></div>
          <h2>Content coming soon</h2>
          {page.soon_text && <p>{page.soon_text}</p>}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link className="btn" href="/">Back to home</Link><Link className="btn ghost" href="/partner">Contact KASE</Link>
          </div>
        </section>
      </div>
    </section>
  );
}
