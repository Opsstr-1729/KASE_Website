'use client';
import Link from 'next/link';
import { useState } from 'react';
import { extProps, isExternal } from '@/lib/util';

export default function Ticker({ items }) {
  const [paused, setPaused] = useState(false);
  if (!items?.length) return null;
  const list = (hidden) => (
    <ul className="ticker-list" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t.id}>
          {t.text}{' '}
          {t.url && (isExternal(t.url)
            ? <a href={t.url} {...extProps(t.url)} tabIndex={hidden ? -1 : undefined}>Details</a>
            : <Link href={t.url} tabIndex={hidden ? -1 : undefined}>Details</Link>)}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`ticker${paused ? ' paused' : ''}`} role="region" aria-label="Latest announcements">
      <div className="wrap">
        <span className="tag">Latest</span>
        <div className="ticker-view"><div className="ticker-track">{list(false)}{list(true)}</div></div>
        <button className="round" type="button" aria-label={paused ? 'Play announcements' : 'Pause announcements'} onClick={() => setPaused((p) => !p)}>
          <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor">
            {paused ? <path d="M4 2l8 5-8 5z" /> : <><rect x="3" y="2" width="3" height="10" /><rect x="8" y="2" width="3" height="10" /></>}
          </svg>
        </button>
      </div>
    </div>
  );
}
