import Icon from './Icon';
import SmartLink from './SmartLink';
import SocialIcon from './SocialIcon';

export default function Footer({ contact, rti = [], rtiLink, social = [] }) {
  return (
    <footer className="site-footer">
      <div className="wrap foot-cols">
        <section className="foot-col" aria-labelledby="rti-h">
          <h3 id="rti-h">RTI officer details</h3>
          <div className="rti">
            {rti.map((r) => (
              <div key={r.id}>
                <div className="role">{r.role}</div>
                {r.name ? (
                  <>
                    <div className="name">{r.name}</div>
                    {r.designation && <div>{r.designation}</div>}
                    <div>{r.phone}{r.phone && r.email ? ' · ' : ''}{r.email && <a href={`mailto:${r.email}`}>{r.email}</a>}</div>
                  </>
                ) : <div className="name tbd">Details to be added</div>}
              </div>
            ))}
            {rtiLink
              ? <SmartLink href={rtiLink}>RTI Act 2005 – disclosures and forms</SmartLink>
              : <span className="tbd">RTI Act 2005 – disclosures and forms (link to be added)</span>}
          </div>
        </section>
        <section className="foot-col" aria-labelledby="loc-h">
          <h3 id="loc-h">Location</h3>
          {contact && (
            <>
              <p className="line"><Icon name="pin" size={16} stroke={1.8} /><span>{contact.org}{(contact.address || []).map((l) => <span key={l}><br />{l}</span>)}</span></p>
              <p className="line"><Icon name="phone" size={16} stroke={1.8} /><span>{contact.phone}</span></p>
              <p className="line"><Icon name="mail" size={16} stroke={1.8} /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
              {contact.map_url && <a className="map" href={contact.map_url} target="_blank" rel="noopener noreferrer"><Icon name="map" size={18} stroke={1.8} />Open in Google Maps</a>}
            </>
          )}
        </section>
        <section className="foot-col" aria-labelledby="soc-h">
          <h3 id="soc-h">Social media</h3>
          <ul className="social">
            {social.map((s) => (
              <li key={s.id}>
                <SmartLink href={s.url} pending={`${s.label} link`} aria-label={s.url ? `KASE on ${s.label} (opens in a new tab)` : undefined}>
                  <span className="badge" aria-hidden="true"><SocialIcon name={s.badge} fallback={s.badge} /></span>
                  <span className="soc-label">{s.label}</span>
                  {s.url && <span className="soc-arrow" aria-hidden="true">↗</span>}
                </SmartLink>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="bottom-bar"><div className="wrap"><span>© Kerala Academy for Skills Excellence</span><span>Skill Development Mission of Government of Keralam, Department of Labour and Skills</span></div></div>
    </footer>
  );
}
