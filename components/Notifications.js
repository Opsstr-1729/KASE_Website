'use client';
import { useState } from 'react';
import DocList from './DocList';
import { byDateDesc } from '@/lib/util';

export default function Notifications({ items, categories }) {
  const [cat, setCat] = useState('');
  const list = items.filter((n) => !cat || n.category === cat).sort(byDateDesc);
  return (
    <>
      <div style={{ marginBottom: 20 }}>
        <ul className="chips" aria-label="Filter notifications">
          {['', ...categories].map((c) => (
            <li key={c || 'all'}>
              <button className="chip" type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c || 'All'}<span className="n">{c ? items.filter((n) => n.category === c).length : items.length}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <DocList key={cat} items={list} icon="bell" pendingLabel="Notification document"
        emptyText={cat ? `No ${cat.toLowerCase()} at the moment.` : 'No notifications at the moment.'} />
    </>
  );
}
