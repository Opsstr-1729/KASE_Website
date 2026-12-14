'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Accessible tabs. items: [{ id, label, content }]. Content can be server-rendered.
 * queryParam: optional URL parameter (e.g. "centre") that selects a tab on load.
 */
export default function Tabs({ items, initial, label, className = '', panelClassName = '', queryParam, basePath, children, ...rest }) {
  const [sel, setSel] = useState(initial || items[0]?.id);
  const [anim, setAnim] = useState(0);
  const refs = useRef({});

  // Let other parts of the page (e.g. a hero photo) follow the selected tab.
  useEffect(() => { if (queryParam) window.dispatchEvent(new CustomEvent('kase:tab', { detail: { group: queryParam, id: sel } })); }, [sel, queryParam]);

  useEffect(() => {
    if (!queryParam) return;
    const v = new URLSearchParams(window.location.search).get(queryParam);
    if (v && items.some((i) => i.id === v)) setSel(v);
  }, [queryParam, items]);

  const select = (id, focus) => {
    setSel(id); setAnim((a) => a + 1); if (focus) refs.current[id]?.focus();
    if (basePath) window.history.replaceState(window.history.state, '', `${basePath}/${id}`);
  };
  const onKey = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return; e.preventDefault();
    select(items[(i + d + items.length) % items.length].id, true);
  };

  return (
    <div className={className} {...rest}>
      {children}
      <div className="tabs" role="tablist" aria-label={label}>
        {items.map((t, i) => (
          <button key={t.id} ref={(el) => (refs.current[t.id] = el)} role="tab" id={`tab-${t.id}`} aria-controls={`panel-${t.id}`}
            aria-selected={sel === t.id} tabIndex={sel === t.id ? 0 : -1} onClick={() => select(t.id)} onKeyDown={(e) => onKey(e, i)}>
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t) => (
        <div key={t.id + (sel === t.id ? anim : '')} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`}
          hidden={sel !== t.id} className={`${panelClassName}${sel === t.id && anim ? ' show' : ''}`}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
