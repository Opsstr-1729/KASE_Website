import { getContent, blocksFor, pageMeta } from '@/lib/content';
import PageHero, { Html } from '@/components/PageHero';
import { Chevron } from '@/components/Icon';
import Vmg from '@/components/Vmg';

export const revalidate = 300;
export async function generateMetadata() {
  const c = await getContent();
  return { title: pageMeta(c, 'about', 'About KASE').title };
}

export default async function AboutPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'about', 'About KASE');
  const why = blocksFor(c, 'about', 'why');
  const what = blocksFor(c, 'about', 'what');
  return (
    <section className="view" id="v-about">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body stack-gap">
        {why.map((b) => (
          <section key={b.id} className="card panel-box prose" data-reveal="">
            {b.title && <h2>{b.title}</h2>}
            <Html html={b.body_html} />
          </section>
        ))}
        {what.length > 0 && (
          <section className="card panel-box" aria-labelledby="what-h" data-reveal="">
            <h2 id="what-h">What we do</h2>
            <p className="lede" style={{ marginBottom: 18 }}>Select a topic to read more.</p>
            {what.map((b) => (
              <details key={b.id} className="acc" name="what" open={b.is_open}>
                <summary><span className="title">{b.title}</span><Chevron /></summary>
                <Html className="acc-body prose" html={b.body_html} />
              </details>
            ))}
          </section>
        )}
        <Vmg vmg={c.settings.vmg} prefix="about" aria-label="Vision, mission and goal" />
      </div>
    </section>
  );
}
