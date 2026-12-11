import Icon, { GoArrow } from './Icon';
import SmartLink from './SmartLink';
import { fmtDate } from '@/lib/util';

/** List of documents/notices. Each item: { id, title, url, published_on, category?, file_size? } */
export default function DocList({ items, icon = 'doc', emptyText, pendingLabel = 'This document' }) {
  if (!items.length) return <div className="empty"><Icon name={icon} size={36} /><strong>{emptyText}</strong></div>;
  return (
    <div className="doc-list">
      {items.map((d) => {
        const meta = [d.category, fmtDate(d.published_on), d.file_size].filter(Boolean);
        return (
          <SmartLink key={d.id} href={d.url} className={`card doc${d.url ? '' : ' hover'}`} pending={pendingLabel} data-reveal=""
            style={d.url ? undefined : { font: 'inherit', textAlign: 'left', cursor: 'pointer', width: '100%' }}>
            {d.cover_url
              ? <img src={d.cover_url} alt="" width={48} height={64} style={{ width: 48, height: 64, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
              : <span className="ico"><Icon name={icon} size={24} /></span>}
            <span className="txt"><strong>{d.title}</strong>{meta.length > 0 && <small>{meta.map((m) => <span key={m}>{m}</span>)}</small>}</span>
            <GoArrow />
          </SmartLink>
        );
      })}
    </div>
  );
}
