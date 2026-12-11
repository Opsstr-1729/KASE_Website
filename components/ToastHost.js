'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

/** Show a short message at the bottom of the screen from anywhere in the app. */
export function toast(message) {
  window.dispatchEvent(new CustomEvent('kase:toast', { detail: message }));
}

/**
 * Global helpers mounted once in the layout:
 *  • toast messages (and "coming soon" notes for any element with data-pending)
 *  • client-side navigation for plain links inside database HTML (data-html blocks)
 *  • old one-page links such as /#pmkvy are redirected to /pmkvy
 */
export default function ToastHost() {
  const [msg, setMsg] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const showMsg = (m) => { setMsg(m); setShow(true); clearTimeout(timer.current); timer.current = setTimeout(() => setShow(false), 3400); };
    const onToast = (e) => showMsg(e.detail);
    const onClick = (e) => {
      const p = e.target.closest('[data-pending]');
      if (p) { e.preventDefault(); showMsg(`${p.dataset.pending} will be added soon.`); return; }
      const a = e.target.closest('[data-html] a[href^="/"]');
      if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && a.target !== '_blank') { e.preventDefault(); router.push(a.getAttribute('href')); }
    };
    window.addEventListener('kase:toast', onToast);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('kase:toast', onToast); document.removeEventListener('click', onClick); };
  }, [router]);

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (pathname === '/' && /^[a-z][a-z0-9-]+$/.test(h) && h !== 'main') router.replace(h === 'home' ? '/' : '/' + h);
  }, [pathname, router]);

  return <div className={`toast${show ? ' show' : ''}`} role="status" aria-live="polite">{msg}</div>;
}
