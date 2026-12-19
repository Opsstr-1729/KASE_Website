import Link from 'next/link';
import { getContent } from '@/lib/content';
import Icon, { Arrow } from '@/components/Icon';
import SmartLink from '@/components/SmartLink';
import Marquee from '@/components/Marquee';
import { LeaderSlides } from '@/components/Slideshows';
import { HomeBoard, AboutMore } from '@/components/Board';
import { extProps } from '@/lib/util';

export const revalidate = 300;


export default async function Home() {
  const c = await getContent();
  const about = c.settings.home_about || [];
  const ledes = c.settings.home_section_ledes || {};
  return (
    <section className="view" id="v-home">
      <div className="wrap home-top">
        <section className="card about-panel" aria-labelledby="about-h" data-reveal="" style={{ '--i': 0 }}>
          <h2 id="about-h">About KASE</h2>
          <div className="desc">
            {about.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
            <AboutMore action={<Link className="btn" href="/about">Read more about KASE <Arrow size={16} className="arr" /></Link>}>
              {about.slice(2).map((p, i) => <p key={i}>{p}</p>)}
            </AboutMore>
          </div>
        </section>
        <section className="card panel lead-panel" aria-label="Leadership" data-reveal="" style={{ '--i': 1 }}>
          <div className="panel-title"><h2>Leadership</h2></div>
          <LeaderSlides leaders={c.leaders} />
        </section>
      </div>

      <section className="band tint" aria-labelledby="board-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="board-h">Board of Directors</h2>{ledes.board && <p>{ledes.board}</p>}</div><Link className="link-arrow" href="/board">Board page <Arrow /></Link></div>
          <HomeBoard board={c.board} />
        </div>
      </section>

      <section className="band" aria-labelledby="coe-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="coe-h">Our Centres of Excellence</h2>{ledes.centres && <p>{ledes.centres}</p>}</div><Link className="link-arrow" href="/centres-of-excellence">View all Centres of Excellence <Arrow /></Link></div>
          <div className="coe-grid">
            {c.centres.map((ce, i) => (
              <Link key={ce.id} className="card coe" href={`/centres-of-excellence/${ce.slug}`} data-reveal="" style={{ '--i': i }}>
                <div className="logo">{ce.logo_url && <img src={ce.logo_url} alt={`${ce.tab_label} logo`} />}</div>
                <div className="body"><strong>{ce.name}</strong><small>{ce.card_summary}</small><span className="link-arrow" style={{ marginTop: 'auto', fontSize: 14.5 }}>Explore <Arrow /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint" aria-labelledby="act-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="act-h">Our activities</h2>{ledes.activities && <p>{ledes.activities}</p>}</div></div>
          <div className="act-grid" id="activities">
            {c.activities.map((a, i) => {
              const inner = (
                <>
                  {a.logo_url ? <span className="act-logo"><img src={a.logo_url} alt={`${a.title} logo`} /></span> : <span className="ico"><Icon name={a.icon} size={30} /></span>}
                  <strong>{a.title}</strong>
                  <small className={a.description ? undefined : 'tbd'}>{a.description || 'Description to be added'}</small>
                  {a.url && <span className="go">Learn more <Arrow /></span>}
                </>
              );
              const style = { '--i': i % 4 };
              return a.url
                ? (a.url.startsWith('/') ? <Link key={a.id} className="card init" href={a.url} data-reveal="" style={style}>{inner}</Link>
                  : <a key={a.id} className="card init" href={a.url} {...extProps(a.url)} data-reveal="" style={style}>{inner}</a>)
                : <div key={a.id} className="card init" data-reveal="" style={style}>{inner}</div>;
            })}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="atp-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="atp-h">Our Accredited Partners</h2></div><Link className="link-arrow" href="/accredited-providers">View all training providers <Arrow /></Link></div>
          <div data-reveal="">
            {c.providers.length ? (
              <div className="logo-wall">
                {c.providers.map((p) => (
                  <SmartLink key={p.id} className={`card${p.logo_url ? '' : ' name-tile'}`} href={p.url || '/accredited-providers'} title={p.name}>{p.logo_url ? <img src={p.logo_url} alt={p.name} loading="lazy" /> : <span>{p.name}</span>}</SmartLink>
                ))}
              </div>
            ) : <div className="empty"><Icon name="shield" size={36} /><strong>Accredited training providers will be listed here soon.</strong></div>}
          </div>
        </div>
      </section>

      <section className="band tint" aria-labelledby="mou-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="mou-h">Our MoU Partners</h2></div></div>
          <Marquee partners={c.partners.filter((p) => (p.kind || 'mou') === 'mou')} />
        </div>
      </section>
      {c.partners.some((p) => p.kind === 'consulting') && (
        <section className="band" aria-labelledby="cons-h">
          <div className="wrap">
            <div className="sec-head" data-reveal=""><div><h2 id="cons-h">Our Consulting Partners</h2></div></div>
            <div className="consult-grid" data-reveal="">
              {c.partners.filter((p) => p.kind === 'consulting').map((p) => {
                const inner = (
                  <>
                    <span className="consult-logo">{p.logo_url ? <img src={p.logo_url} alt="" loading="lazy" /> : <span className="consult-ph">{p.name}</span>}</span>
                    <strong>{p.name}</strong>
                    {p.note && <small>{p.note}</small>}
                  </>
                );
                return p.url ? <a key={p.id} className="card consult" href={p.url} {...extProps(p.url)}>{inner}</a> : <div key={p.id} className="card consult">{inner}</div>;
              })}
            </div>
          </div>
        </section>
      )}
    </section>
  );
}
