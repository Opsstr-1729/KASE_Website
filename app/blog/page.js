import Link from 'next/link';
import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import Icon, { Arrow } from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent(); const m = pageMeta(c, 'blog', 'Our Blog');
  return { title: m.title, description: m.intro };
}
const fmtDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function BlogPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'blog', 'Our Blog');
  const posts = [...c.posts].sort((a, b) => (b.published_on || '').localeCompare(a.published_on || '') || a.sort - b.sort);
  return (
    <section className="view" id="v-blog">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body">
        {!posts.length ? <div className="empty"><Icon name="book" size={36} /><strong>Articles from KASE Chronicle will be published here.</strong><Link className="link-arrow" href="/newsletter">Read KASE Chronicle issues <Arrow /></Link></div> : (
          <div className="blog-grid">
            {posts.map((p, i) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="card blog-card" data-reveal="" style={{ '--i': i % 3 }}>
                {p.cover_url && <img src={p.cover_url} alt="" loading="lazy" />}
                <div className="body">
                  <span className="meta">{[p.source, p.published_on && fmtDate(p.published_on)].filter(Boolean).join(' · ')}</span>
                  <strong>{p.title}</strong>
                  {p.excerpt && <p>{p.excerpt}</p>}
                  <span className="by">By {p.author}{p.author_role ? `, ${p.author_role}` : ''}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
