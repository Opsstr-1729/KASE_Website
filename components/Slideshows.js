'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import SmartLink from './SmartLink';
import Icon, { Arrow } from './Icon';

function useSlideshow(count, interval) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the dot countdown
  useEffect(() => { const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches; setReduced(r); if (r) setPaused(true); }, []);
  const running = !paused && !hover && count > 1;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => { setIdx((i) => (i + 1) % count); setCycle((c) => c + 1); }, interval);
    return () => clearInterval(t);
  }, [running, count, interval, cycle]);
  const go = useCallback((i) => { setIdx(((i % count) + count) % count); setCycle((c) => c + 1); }, [count]);
  const touch = useRef(null);
  const handlers = {
    onPointerEnter: (e) => e.pointerType === 'mouse' && setHover(true),
    onPointerLeave: (e) => e.pointerType === 'mouse' && setHover(false),
    onTouchStart: (e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; },
    onTouchEnd: (e) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1];
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
      touch.current = null;
    },
  };
  return { idx, go, paused, setPaused, running, handlers, reduced, cycle };
}

function Dots({ count, idx, go, labels, running, interval, cycle }) {
  return (
    <div className={`dots${running ? '' : ' static'}`} style={{ '--dur': interval + 'ms' }}>
      {Array.from({ length: count }, (_, n) => (
        <button key={n + (n === idx ? '-' + cycle : '')} type="button" aria-label={labels[n]} aria-current={n === idx ? 'true' : 'false'} onClick={() => go(n)} />
      ))}
    </div>
  );
}

const Prev = (p) => <button className="round" type="button" {...p}><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 2L4 7l5 5" /></svg></button>;
const Next = (p) => <button className="round" type="button" {...p}><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 2l5 5-5 5" /></svg></button>;

export function LeaderSlides({ leaders }) {
  const INTERVAL = 6000;
  const s = useSlideshow(leaders.length, INTERVAL);
  if (!leaders.length) return <div className="empty"><Icon name="person" size={36} /><strong>Leadership messages will appear here.</strong></div>;
  return (
    <>
      <div className="slides" aria-live="polite" {...s.handlers}>
        {leaders.map((l, i) => (
          <article key={l.id} className={`slide${i === s.idx ? ' active' : ''}`} aria-hidden={i !== s.idx}>
            <div className={`photo${l.photo_url ? '' : ' ph'}`}>
              {l.photo_url ? <img src={l.photo_url} alt={`Photo of ${l.name || l.role}`} /> : <><Icon name="person" size={56} stroke={1.3} /><span>Photo to be added</span></>}
            </div>
            <div className="who"><strong className={l.name ? undefined : 'tbd'}>{l.name || 'Name to be added'}</strong><span>{l.role}</span></div>
            <blockquote className={l.message ? undefined : 'tbd'}>{l.message || 'Message to be added.'}</blockquote>
            {l.url && <SmartLink className="link-arrow more" href={l.url}>Read full message <Arrow /></SmartLink>}
          </article>
        ))}
      </div>
      <div className="controls">
        <Prev aria-label="Previous message" onClick={() => s.go(s.idx - 1)} />
        <Dots count={leaders.length} idx={s.idx} go={s.go} labels={leaders.map((l) => l.role)} running={s.running} interval={INTERVAL} cycle={s.cycle} />
        <Next aria-label="Next message" onClick={() => s.go(s.idx + 1)} />
        <button className="round" type="button" style={{ marginLeft: 'auto' }} aria-label={s.paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => s.setPaused((p) => !p)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">{s.paused ? <path d="M4 2l8 5-8 5z" /> : <><rect x="3" y="2" width="3" height="10" /><rect x="8" y="2" width="3" height="10" /></>}</svg>
        </button>
      </div>
    </>
  );
}

export function HighlightSlides({ highlights }) {
  const INTERVAL = 6500;
  const s = useSlideshow(highlights.length, INTERVAL);
  if (!highlights.length) return <div className="feature"><div className="ph" style={{ position: 'absolute', inset: 0 }}><Icon name="image" size={64} />Photos will appear here.</div></div>;
  return (
    <>
      <div className="feature" aria-live="polite" {...s.handlers}>
        {highlights.map((h, i) => (
          <figure key={h.id} className={`fslide${i === s.idx ? ' active' : ''}`} aria-hidden={i !== s.idx}>
            {h.image_url ? <img src={h.image_url} alt={h.alt || h.caption} /> : <div className="ph"><Icon name="image" size={72} stroke={1.2} /><span>Event photo to be added</span></div>}
            <figcaption>
              <strong className="fcap">{h.url ? <SmartLink href={h.url}>{h.caption}</SmartLink> : h.caption}</strong>
              {h.description && <span className="fdesc">{h.description}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      {highlights.length > 1 && <div className="meta">
        <Dots count={highlights.length} idx={s.idx} go={s.go} labels={highlights.map((_, i) => `Photo ${i + 1}`)} running={s.running} interval={INTERVAL} cycle={s.cycle} />
        <div className="navs">
          <Prev aria-label="Previous photo" onClick={() => s.go(s.idx - 1)} />
          <Next aria-label="Next photo" onClick={() => s.go(s.idx + 1)} />
        </div>
      </div>}
    </>
  );
}
