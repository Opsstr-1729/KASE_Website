'use client';
import { useEffect, useState } from 'react';

/** Sticky in-page navigation that highlights the section being read. */
export default function PmkvySubnav({ sections }) {
  const [on, setOn] = useState(sections[0]?.[0]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) setOn(en.target.id); }), { rootMargin: '-35% 0px -60% 0px' });
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => spy.disconnect();
  }, [sections]);
  const jump = (e, id) => {
    e.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  };
  return (
    <nav className="subnav" aria-label="On this page">
      <div className="wrap">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={on === id ? 'on' : undefined} aria-current={on === id ? 'location' : undefined} onClick={(e) => jump(e, id)}>{label}</a>
        ))}
      </div>
    </nav>
  );
}
