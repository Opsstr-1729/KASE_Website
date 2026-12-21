import SmartLink from './SmartLink';

/** Static grid of partner cards (logo + name + optional note). Used for MoU and consulting partners so both share one card size. */
export default function PartnerGrid({ partners, label }) {
  if (!partners.length) return null;
  return (
    <div className="partner-grid" role="list" aria-label={label} data-reveal="">
      {partners.map((m) => {
        const inner = (
          <>
            <div className="mou-logo">
              {m.logo_url ? <img src={m.logo_url} alt={`${m.name} logo`} loading="lazy" /> : <span className="ph">Logo to be added</span>}
            </div>
            <strong>{m.name}</strong>
            {m.note && <small>{m.note}</small>}
          </>
        );
        return m.url
          ? <SmartLink key={m.id} role="listitem" className="card mou pg-card" href={m.url}>{inner}</SmartLink>
          : <article key={m.id} role="listitem" className="card mou pg-card">{inner}</article>;
      })}
    </div>
  );
}
