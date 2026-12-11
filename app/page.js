import Link from 'next/link';
import { getContent } from '@/lib/content';
import Icon, { Arrow, GoArrow } from '@/components/Icon';
import SmartLink from '@/components/SmartLink';
import Vmg from '@/components/Vmg';
import Marquee from '@/components/Marquee';
import { LeaderSlides, HighlightSlides } from '@/components/Slideshows';
import { HomeBoard, AboutMore } from '@/components/Board';
import { extProps } from '@/lib/util';

export const revalidate = 300;


export default async function Home() {
  const c = await getContent();
  const about = c.settings.home_about || [];
  const ledes = c.settings.home_section_ledes || {};
  return (
    <section className="view" id="v-home">
      <div className="wrap home">
        <section className="card panel" aria-label="Messages from leadership" data-reveal="" style={{ '--i': 0 }}>
          <div className="panel-title"><h2>Leadership</h2></div>
          <LeaderSlides leaders={c.leaders} />
        </section>
        <section className="card panel featured" aria-label="Highlights" data-reveal="" style={{ '--i': 1 }}>
          <div className="panel-title"><h2>Highlights</h2><Link className="link-arrow" href="/gallery">View in gallery <Arrow /></Link></div>
          <HighlightSlides highlights={c.highlights} />
        </section>
        <section className="card panel" aria-label="Login" data-reveal="" style={{ '--i': 2 }}>
          <div className="panel-title"><h2>Login</h2></div>
          <div className="logins">
            {c.logins.map((l) => (
              <SmartLink key={l.id} className="login" href={l.url} pending={`${l.title} login link`}>
                <span className="ico"><Icon name={l.icon} size={22} stroke={1.6} /></span>
                <span className="txt"><strong>{l.title}</strong><small>{l.note}</small></span>
                <GoArrow />
              </SmartLink>
            ))}
          </div>
        </section>
      </div>

      <section className="band tint" aria-labelledby="about-h">
        <div className="wrap about">
          <div data-reveal="">
            <div className="sec-head" style={{ marginBottom: 18 }}><h2 id="about-h">About KASE</h2></div>
            <div className="desc">
              {about.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
              <AboutMore action={<Link className="btn" href="/about">Read more about KASE <Arrow size={16} className="arr" /></Link>}>
                {about.slice(2).map((p, i) => <p key={i}>{p}</p>)}
              </AboutMore>
            </div>
          </div>
          <Vmg vmg={c.settings.vmg} prefix="home" style={{ '--i': 2 }} />
        </div>
      </section>

      <section className="band" aria-labelledby="board-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="board-h">Board of Directors</h2>{ledes.board && <p>{ledes.board}</p>}</div><Link className="link-arrow" href="/board">Board page <Arrow /></Link></div>
          <HomeBoard board={c.board} />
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

      <section className="band" aria-labelledby="coe-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="coe-h">Our Centres of Excellence</h2>{ledes.centres && <p>{ledes.centres}</p>}</div><Link className="link-arrow" href="/centres-of-excellence">View all Centres of Excellence <Arrow /></Link></div>
          <div className="coe-grid">
            {c.centres.map((ce, i) => (
              <Link key={ce.id} className="card coe" href={`/centres-of-excellence?centre=${ce.slug}`} data-reveal="" style={{ '--i': i }}>
                <div className="logo">{ce.logo_url && <img src={ce.logo_url} alt={`${ce.tab_label} logo`} />}</div>
                <div className="body"><strong>{ce.name}</strong><small>{ce.card_summary}</small><span className="link-arrow" style={{ marginTop: 'auto', fontSize: 14.5 }}>Explore <Arrow /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint" aria-labelledby="atp-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="atp-h">Our Accredited Training Providers</h2></div><Link className="link-arrow" href="/accredited-providers">View all training providers <Arrow /></Link></div>
          <div data-reveal="">
            {c.providers.length ? (
              <div className="logo-wall">
                {c.providers.map((p) => (
                  <SmartLink key={p.id} className="card" href={p.url || '/accredited-providers'} title={p.name}><img src={p.logo_url} alt={p.name} loading="lazy" /></SmartLink>
                ))}
              </div>
            ) : <div className="empty"><Icon name="shield" size={36} /><strong>Accredited training providers will be listed here soon.</strong></div>}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="mou-h">
        <div className="wrap">
          <div className="sec-head" data-reveal=""><div><h2 id="mou-h">Our MoU Partners</h2></div></div>
          <Marquee partners={c.partners} />
        </div>
      </section>
    </section>
  );
}
