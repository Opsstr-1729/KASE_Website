// Decorative page background: flowing wave lines, a faint dot network and a few shooting stars.
// Server-rendered, no JavaScript. Fixed behind the content; only small transform/opacity
// animations run, and none on phones/tablets or for reduced-motion users.

const W = 1440;

/** A smooth wave that repeats exactly every `period` px, so it tiles horizontally. */
function wave(y, amp, period, phase = 0) {
  const steps = 40, pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * W * 2;
    pts.push([x, y + amp * Math.sin(((x + phase) / period) * Math.PI * 2)]);
  }
  return 'M' + pts.map(([x, yy]) => `${x.toFixed(0)} ${yy.toFixed(0)}`).join(' L');
}

const LINES = [
  { y: 150, amp: 34, period: 720, phase: 0, o: 0.22, c: '#2b6cb0' },
  { y: 178, amp: 26, period: 480, phase: 120, o: 0.17, c: '#0E5774' },
  { y: 210, amp: 40, period: 720, phase: 260, o: 0.14, c: '#1a365d' },
  { y: 660, amp: 38, period: 720, phase: 180, o: 0.20, c: '#0E5774' },
  { y: 692, amp: 24, period: 480, phase: 0, o: 0.16, c: '#2b6cb0' },
  { y: 726, amp: 44, period: 720, phase: 400, o: 0.13, c: '#1a365d' },
];

// Three stars, long quiet gaps between them.
const STARS = [
  { top: 12, left: 82, len: 130, dur: 14, delay: 2 },
  { top: 46, left: 64, len: 110, dur: 17, delay: 8 },
  { top: 74, left: 90, len: 120, dur: 15, delay: 13 },
];

export default function SiteBackground() {
  return (
    <div className="site-bg" aria-hidden="true">
      <div className="bg-dots" />
      <svg className="bg-waves" viewBox={`0 0 ${W * 2} 900`} preserveAspectRatio="none">
        {LINES.map((l, i) => (
          <path key={i} d={wave(l.y, l.amp, l.period, l.phase)} fill="none" stroke={l.c} strokeOpacity={l.o} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {STARS.map((s, i) => (
        <span key={i} className="star" style={{ top: `${s.top}%`, left: `${s.left}%`, '--len': `${s.len}px`, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
      ))}
    </div>
  );
}
