import SmartLink from './SmartLink';

function PartnerCard({ m, hidden }) {
  const inner = (
    <>
      {m.logo_url
        ? <div className="mou-logo"><img src={m.logo_url} alt={hidden ? '' : `${m.name} ${m.logo_framed ? 'flag' : 'logo'}`} className={m.logo_framed ? 'framed' : undefined} loading="lazy" /></div>
        : <div className="ph">Partner logo to be added</div>}
      <strong>{m.name}</strong><small>{m.note}</small>
    </>
  );
  const ah = hidden ? { 'aria-hidden': 'true' } : {};
  return m.url
    ? <SmartLink className="card mou" href={m.url} tabIndex={hidden ? -1 : undefined} {...ah}>{inner}</SmartLink>
    : <article className="card hover mou" {...ah}>{inner}</article>;
}

/** Continuous scrolling strip of MoU partners. Pauses on hover/focus; still for reduced motion. */
export default function Marquee({ partners }) {
  if (!partners.length) return null;
  const reps = Math.max(1, Math.ceil(8 / partners.length));
  const group = (hidden) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {Array.from({ length: reps }, (_, r) => partners.map((m) => <PartnerCard key={`${r}-${m.id}`} m={m} hidden={hidden || r > 0} />))}
    </div>
  );
  return (
    <div className="marquee" data-reveal="" aria-label="MoU partners" style={{ '--mq-dur': `${partners.length * reps * 4.5}s` }}>
      <div className="marquee-track">{group(false)}{group(true)}</div>
    </div>
  );
}
