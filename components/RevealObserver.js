'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Fades sections in as they scroll into view and counts up figures marked data-count. */
export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const countUp = (el) => {
      if (el.dataset.done) return; el.dataset.done = '1';
      const end = Number(el.dataset.count), suf = el.dataset.suffix || '';
      const fmt = (v) => v.toLocaleString('en-IN') + suf;
      if (reduced) { el.textContent = fmt(end); return; }
      const t0 = performance.now();
      const step = (now) => { const p = Math.min(1, (now - t0) / 1200); el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const reveal = (el) => { el.classList.add('in'); el.querySelectorAll('[data-count]').forEach(countUp); };
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('[data-reveal]').forEach(reveal); return undefined; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { reveal(en.target); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    // Label table cells with their column names for the stacked phone layout
    const label = () => document.querySelectorAll('table.stack').forEach((t) => {
      const head = t.tHead ? [...t.tHead.rows[0].cells].map((c) => c.textContent) : null;
      if (!head) return;
      t.querySelectorAll('tbody tr').forEach((r) => [...r.cells].forEach((c, i) => { if (c.dataset.l === undefined) c.dataset.l = head[i] || ''; }));
    });
    const scan = () => { label(); document.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => io.observe(el)); };
    scan();
    const mo = new MutationObserver(scan);
    const main = document.getElementById('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
  return null;
}
