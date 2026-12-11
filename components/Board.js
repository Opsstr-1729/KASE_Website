'use client';
import { useState } from 'react';
import Icon from './Icon';
import { initials } from '@/lib/util';

export function Director({ d, extra, k, reveal }) {
  return (
    <article className={`card hover director${extra ? ' extra' : ''}`} data-group={d.grp} style={{ '--k': k, '--i': k % 5 }} data-reveal={reveal ? '' : undefined}>
      <div className="avatar" aria-hidden={d.photo_url ? undefined : 'true'}>
        {d.photo_url ? <img src={d.photo_url} alt={`Photo of ${d.name}`} loading="lazy" /> : d.grp === 'office' ? <Icon name="bank" size={34} /> : initials(d.name)}
      </div>
      <strong>{d.name}</strong><small>{d.detail}</small><span className="tag-soft">{d.position}</span>
    </article>
  );
}

/** Homepage: first five directors, with a button to reveal the rest. */
export function HomeBoard({ board, show = 5 }) {
  const [all, setAll] = useState(false);
  return (
    <>
      <div className={`board-grid${all ? ' all' : ''}`} id="homeBoard">
        {board.map((d, i) => <Director key={d.id} d={d} extra={i >= show} k={i >= show ? i - show : i} reveal={i < show} />)}
      </div>
      {board.length > show && (
        <div className="center-row">
          <button className="btn ghost toggle-btn" type="button" aria-expanded={all} aria-controls="homeBoard" onClick={() => setAll((a) => !a)}>
            <span>{all ? 'Show fewer' : `Show all ${board.length} directors`}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5l4 4 4-4" /></svg>
          </button>
        </div>
      )}
    </>
  );
}

/** Board page: filter chips by group. */
export function BoardFilter({ board, groups }) {
  const [f, setF] = useState('all');
  const [n, setN] = useState(0);
  const shown = board.filter((d) => f === 'all' || d.grp === f);
  const chips = [['all', 'All'], ...Object.entries(groups || {})];
  return (
    <>
      <div className="field-inline" style={{ marginBottom: 22 }} role="group" aria-label="Filter directors">
        <ul className="chips">
          {chips.map(([k, v]) => (
            <li key={k}>
              <button className="chip" type="button" aria-pressed={f === k} onClick={() => { setF(k); setN((x) => x + 1); }}>
                {v}<span className="n">{k === 'all' ? board.length : board.filter((d) => d.grp === k).length}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="board-grid all" id="pageBoard" key={n}>
        {shown.map((d, i) => <Director key={d.id} d={d} k={i} />)}
      </div>
    </>
  );
}

/** Homepage About: extra paragraphs expand on click; `action` is the "Read more" link beside the toggle. */
export function AboutMore({ children, action }) {
  const [open, setOpen] = useState(false);
  const hasMore = Boolean(children && (!Array.isArray(children) || children.length));
  return (
    <>
      {hasMore && <div className={`more-text${open ? ' open' : ''}`} id="aboutMore"><div>{children}</div></div>}
      <div className="about-actions">
        {hasMore && (
          <button className="btn ghost toggle-btn" type="button" aria-expanded={open} aria-controls="aboutMore" onClick={() => setOpen((o) => !o)}>
            <span>{open ? 'Show less' : 'Show more'}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5l4 4 4-4" /></svg>
          </button>
        )}
        {action}
      </div>
    </>
  );
}
