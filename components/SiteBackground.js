'use client';
// Decorative page background: flowing wave lines, a dot network and shooting stars.
// Layers drift with scrolling at different speeds (parallax). Animations use transform/opacity only.
// Each layer is two identical screen-high tiles stacked, so the scroll offset can loop seamlessly.
import { useEffect, useRef } from 'react';

const W = 1440;

/** A smooth wave that repeats exactly every `period` px, so it tiles horizontally. */
function wave(y, amp, period, phase = 0) {
  const steps = 48, pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * W * 2;
    pts.push([x, y + amp * Math.sin(((x + phase) / period) * Math.PI * 2)]);
  }
  return 'M' + pts.map(([x, yy]) => `${x.toFixed(1)} ${yy.toFixed(1)}`).join(' L');
}

const TOP = [
  { y: 140, amp: 36, period: 720, phase: 0, o: 0.30, c: '#2b6cb0' },
  { y: 168, amp: 28, period: 480, phase: 120, o: 0.24, c: '#0E5774' },
  { y: 200, amp: 42, period: 720, phase: 260, o: 0.20, c: '#1a365d' },
  { y: 232, amp: 22, period: 360, phase: 60, o: 0.16, c: '#2b6cb0' },
];
const BOTTOM = [
  { y: 640, amp: 40, period: 720, phase: 180, o: 0.26, c: '#0E5774' },
  { y: 672, amp: 26, period: 480, phase: 0, o: 0.22, c: '#2b6cb0' },
  { y: 706, amp: 46, period: 720, phase: 400, o: 0.18, c: '#1a365d' },
  { y: 742, amp: 20, period: 360, phase: 200, o: 0.15, c: '#64748b' },
];

// Shooting stars: position in the tile (%), length (px), cycle (s) and start delay (s).
const STARS = [
  { top: 8, left: 78, len: 150, dur: 7, delay: 0.5 },
  { top: 22, left: 40, len: 110, dur: 9, delay: 3.2 },
  { top: 36, left: 92, len: 170, dur: 8, delay: 5.6 },
  { top: 52, left: 62, len: 130, dur: 10, delay: 1.8 },
  { top: 66, left: 28, len: 120, dur: 8.5, delay: 6.9 },
  { top: 80, left: 85, len: 160, dur: 9.5, delay: 4.1 },
  { top: 14, left: 15, len: 100, dur: 11, delay: 8.3 },
  { top: 90, left: 50, len: 140, dur: 7.5, delay: 2.6 },
];

const Waves = ({ set, cls }) => (
  <svg className={`bg-waves ${cls}`} viewBox={`0 0 ${W * 2} 900`} preserveAspectRatio="none">
    {set.map((l, i) => (
      <path key={i} d={wave(l.y, l.amp, l.period, l.phase)} fill="none" stroke={l.c} strokeOpacity={l.o} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    ))}
  </svg>
);

const Stars = () => STARS.map((s, i) => (
  <span key={i} className="star" style={{ top: `${s.top}%`, left: `${s.left}%`, '--len': `${s.len}px`, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
));

export default function SiteBackground() {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let ticking = false;
    const update = () => {
      const h = window.innerHeight || 1, y = window.scrollY;
      el.style.setProperty('--o1', `${(y * 0.12) % h}px`);   // slow layer: dots + top waves
      el.style.setProperty('--o2', `${(y * 0.32) % h}px`);   // fast layer: bottom waves + stars
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  const tileSlow = (k) => <div className="bg-tile" key={k}><div className="bg-dots" /><Waves set={TOP} cls="bg-waves-a" /></div>;
  const tileFast = (k) => <div className="bg-tile" key={k}><Waves set={BOTTOM} cls="bg-waves-b" /><Stars /></div>;

  return (
    <div className="site-bg" aria-hidden="true" ref={root}>
      <div className="bg-glow bg-glow-a" />
      <div className="bg-glow bg-glow-b" />
      <div className="bg-layer bg-layer-slow">{tileSlow(1)}{tileSlow(2)}</div>
      <div className="bg-layer bg-layer-fast">{tileFast(1)}{tileFast(2)}</div>
    </div>
  );
}
