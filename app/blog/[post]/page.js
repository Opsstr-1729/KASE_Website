import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
import { Html } from '@/components/PageHero';

export const revalidate = 300;
const fmt = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export async function generateStaticParams() {
  const c = await getContent();
  return c.posts.map((p) => ({ post: p.slug }));
}
export async function generateMetadata({ params }) {
  const { post } = await params; const c = await getContent();
  const p = c.posts.find((x) => x.slug === post);
  return p ? { title: p.title, description: p.excerpt } : {};
}
export default async function PostPage({ params }) {
  const { post } = await params; const c = await getContent();
  const p = c.posts.find((x) => x.slug === post);
  if (!p) notFound();
  return (
    <section className="view" id="v-post">
      <div className="page-hero"><div className="wrap">
        <div className="crumbs"><Link href="/">Home</Link>{' › '}<Link href="/blog">Our Blog</Link></div>
        <h1>{p.title}</h1>
        <p className="post-meta">By <strong>{p.author}</strong>{p.author_role ? `, ${p.author_role}` : ''}{p.published_on ? ` · ${fmt(p.published_on)}` : ''}{p.source ? ` · ${p.source}` : ''}</p>
      </div></div>
      <div className="wrap page-body">
        <article className="card panel-box prose post-body">
          {p.cover_url && <img className="post-cover" src={p.cover_url} alt="" />}
          <Html html={p.body_html} />
          <p className="post-credit">Written by {p.author}{p.author_role ? `, ${p.author_role}` : ''}. First published in {p.source || 'KASE Chronicle'}.</p>
        </article>
      </div>
    </section>
  );
}
export const dynamicParams = true;
