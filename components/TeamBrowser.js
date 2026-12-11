'use client';
import { useMemo, useState } from 'react';
import Icon, { Chevron } from './Icon';
import { initials } from '@/lib/util';

function Mark({ text, q }) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return text;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>;
}

/** Team in collapsible groups with live search across all groups. */
export default function TeamBrowser({ groups }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(() => Object.fromEntries(groups.map((g, i) => [g.id, i === 0])));
  const query = q.trim().toLowerCase();
  const total = groups.reduce((a, g) => a + g.people.length, 0);

  const filtered = useMemo(() => groups.map((g) => ({
    ...g, matches: g.people.filter((p) => !query || `${p.name} ${p.role}`.toLowerCase().includes(query)),
  })), [groups, query]);
  const shownCount = filtered.reduce((a, g) => a + g.matches.length, 0);
  const visible = filtered.filter((g) => g.matches.length);
  const allOpen = visible.every((g) => (query ? true : open[g.id]));

  return (
    <>
      <div className="team-tools">
        <label htmlFor="teamSearch" style={{ position: 'absolute', left: -9999 }}>Search the team</label>
        <input className="search" id="teamSearch" type="search" placeholder="Search by name or role" value={q} onChange={(e) => setQ(e.target.value)} />
        <span className="count" aria-live="polite">{query ? `${shownCount} of ${total} members` : `${total} members in ${groups.length} groups`}</span>
        {!query && (
          <button className="btn ghost" type="button" onClick={() => setOpen(Object.fromEntries(groups.map((g) => [g.id, !allOpen])))}>
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        )}
      </div>
      <div id="teamGroups">
        {visible.map((g) => {
          const isOpen = query ? true : !!open[g.id];
          return (
            <details key={g.id} className="acc team-acc" open={isOpen}
              onToggle={(e) => { if (!query) { const o = e.currentTarget.open; setOpen((s) => (s[g.id] === o ? s : { ...s, [g.id]: o })); } }}>
              <summary><span className="title">{g.name}</span><span className="count">{query ? `${g.matches.length} of ${g.people.length}` : g.people.length}</span><Chevron /></summary>
              <div className="acc-body">
                <div className="team-grid">
                  {g.matches.map((p) => (
                    <div key={p.id} className="member">
                      <div className="avatar" aria-hidden={p.photo_url ? undefined : 'true'}>
                        {p.photo_url ? <img src={p.photo_url} alt={`Photo of ${p.name}`} loading="lazy" /> : initials(p.name)}
                      </div>
                      <div><strong><Mark text={p.name} q={query} /></strong><small><Mark text={p.role || ''} q={query} /></small></div>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          );
        })}
      </div>
      {shownCount === 0 && (
        <div className="empty" style={{ display: 'flex' }}><Icon name="search" size={36} stroke={1.6} /><strong>No team members match your search.</strong></div>
      )}
    </>
  );
}
