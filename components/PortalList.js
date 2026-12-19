import { Html } from './PageHero';
import Icon from './Icon';

/** Cards that link out to external portals (jobs, e-learning). A card without a link shows "Link to be added". */
export default function PortalList({ items, icon = 'globe' }) {
  return (
    <ul className="portal-list">
      {items.map((p, i) => {
        const inner = (
          <>
            <span className="ico" aria-hidden="true"><Icon name={icon} size={24} /></span>
            <span className="txt">
              <strong><Html as="span" html={p.title} /></strong>
              <Html as="small" html={p.body_html} />
              <em className="host">{p.badge ? p.badge.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : 'Link to be added'}</em>
            </span>
            {p.badge && <span className="go" aria-hidden="true">↗</span>}
          </>
        );
        return (
          <li key={p.id} data-reveal="" style={{ '--i': i % 4 }}>
            {p.badge
              ? <a className="card portal" href={p.badge} target="_blank" rel="noopener noreferrer">{inner}<span className="sr-only"> (opens in a new tab)</span></a>
              : <div className="card portal pending">{inner}</div>}
          </li>
        );
      })}
    </ul>
  );
}
