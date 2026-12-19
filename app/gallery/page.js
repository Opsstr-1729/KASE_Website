import { getContent, pageMeta } from '@/lib/content';
import PageHero from '@/components/PageHero';
import Icon from '@/components/Icon';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent(); const m = pageMeta(c, 'gallery', 'Gallery');
  return { title: m.title, description: m.intro };
}
const fmt = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const ytId = (u) => (u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];

export default async function GalleryPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'gallery', 'Gallery');
  // Newest first; undated items at the end in their own group.
  const items = [...c.gallery].sort((a, b) => (b.event_date || '').localeCompare(a.event_date || '') || a.sort - b.sort);
  const groups = [];
  for (const g of items) {
    const key = g.event_date ? g.event_date.slice(0, 4) : 'Other';
    (groups.at(-1)?.key === key ? groups.at(-1).list : (groups.push({ key, list: [] }), groups.at(-1).list)).push(g);
  }
  return (
    <section className="view" id="v-gallery">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body stack-gap">
        {!items.length && <div className="empty"><Icon name="image" size={36} /><strong>Photos and videos will be published here.</strong></div>}
        {groups.map((grp) => (
          <section key={grp.key} aria-labelledby={`gal-${grp.key}`}>
            <h2 className="gal-year" id={`gal-${grp.key}`}>{grp.key}</h2>
            <div className="gal-grid">
              {grp.list.map((g, i) => {
                const yt = g.kind === 'video' && ytId(g.media_url || '');
                return (
                  <figure key={g.id} className="card gal-item" data-reveal="" style={{ '--i': i % 3 }}>
                    <div className="media">
                      {g.kind === 'video'
                        ? (yt ? <iframe src={`https://www.youtube-nocookie.com/embed/${yt}`} title={g.title} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
                          : <video src={g.media_url} poster={g.thumb_url || undefined} controls preload="none" />)
                        : <a href={g.media_url} target="_blank" rel="noopener noreferrer"><img src={g.media_url} alt={g.alt || g.title} loading="lazy" /><span className="sr-only"> (open full size in a new tab)</span></a>}
                      {g.kind === 'video' && <span className="badge-video">Video</span>}
                    </div>
                    <figcaption>
                      {g.event_date && <time dateTime={g.event_date}>{fmt(g.event_date)}</time>}
                      <strong>{g.title}</strong>
                      {g.description && <p>{g.description}</p>}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
