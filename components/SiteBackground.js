// Decorative page background: flowing wave lines and a faint dot network.
// Pure SVG + CSS (transform-only animation), fixed behind all content, hidden from screen readers.

const W = 1440;

/** A smooth sine-like wave that repeats exactly every `period` px, so it tiles seamlessly. */
function wave(y, amp, period, phase = 0) {
  const steps = 48, pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * W * 2;
    pts.push([x, y + amp * Math.sin(((x + phase) / period) * Math.PI * 2)]);
  }
  return 'M' + pts.map(([x, yy]) => `${x.toFixed(1)} ${yy.toFixed(1)}`).join(' L');
}

const TOP = [
  { y: 150, amp: 34, period: 720, phase: 0, o: 0.16, c: '#2b6cb0' },
  { y: 175, amp: 28, period: 480, phase: 120, o: 0.12, c: '#0E5774' },
  { y: 205, amp: 40, period: 720, phase: 260, o: 0.10, c: '#1a365d' },
  { y: 235, amp: 22, period: 360, phase: 60, o: 0.08, c: '#2b6cb0' },
];
const BOTTOM = [
  { y: 690, amp: 38, period: 720, phase: 180, o: 0.14, c: '#0E5774' },
  { y: 720, amp: 26, period: 480, phase: 0, o: 0.11, c: '#2b6cb0' },
  { y: 752, amp: 44, period: 720, phase: 400, o: 0.09, c: '#1a365d' },
  { y: 785, amp: 20, period: 360, phase: 200, o: 0.07, c: '#64748b' },
];

const Lines = ({ set }) => set.map((l, i) => (
  <path key={i} d={wave(l.y, l.amp, l.period, l.phase)} fill="none" stroke={l.c} strokeOpacity={l.o} strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
));

export default function SiteBackground() {
  return (
    <div className="site-bg" aria-hidden="true">
      <div className="bg-glow bg-glow-a" />
      <div className="bg-glow bg-glow-b" />
      <div className="bg-dots" />
      <svg className="bg-waves bg-waves-a" viewBox={`0 0 ${W * 2} 900`} preserveAspectRatio="none"><Lines set={TOP} /></svg>
      <svg className="bg-waves bg-waves-b" viewBox={`0 0 ${W * 2} 900`} preserveAspectRatio="none"><Lines set={BOTTOM} /></svg>
    </div>
  );
}
