'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Arrow, Caret } from './Icon';
import { toast } from './ToastHost';

const NAV = [
  { href: '/', label: 'Home' },
  { label: 'KASE', id: 'kase', items: [
    { href: '/about', label: 'About KASE' }, { href: '/board', label: 'Our Board of Directors' }, { href: '/team', label: 'Our Team' } ] },
  { label: 'Our Centres of Excellence', id: 'coe', cls: 'two coe', centres: true }, // items filled from the database
  { href: '/skill-india-international-centre', label: 'Skill India International Centre', cls: 'two' },
  { label: 'Training Providers & Affiliated Courses', id: 'atp', cls: 'wide', items: [
    { href: '/accredited-providers', label: 'Accredited Training Providers' }, { href: '/affiliated-courses', label: 'Affiliated Courses' } ] },
  { href: '/ksid', label: 'KSID' },
  { href: '/dsdc', label: 'DSDCs' },
  { href: '/indiaskills', label: 'IndiaSkills' },
  { href: '/pmkvy', label: 'PMKVY' },
  { href: '/pmis', label: 'PMIS' },
  { href: '/assessment-portal', label: 'Assessment Portal', cls: 'two' },
  { href: '/notifications', label: 'Notifications' },
  { label: 'Publications', id: 'pub', group: 'Newsletter & Reports', items: [
    { href: '/newsletter', label: 'Newsletter' }, { href: '/reports', label: 'Reports' } ] },
  { href: '/blog', label: 'Our Blog' },
  { href: '/gallery', label: 'Gallery' },
  // Shown only in the phone/tablet menu – on larger screens the top bar links and buttons cover them.
  { href: '/partner', label: 'Partner Us', mobileOnly: true },
  { href: '/e-learning', label: 'E-Learning', mobileOnly: true },
  { href: '/jobs', label: 'Jobs', mobileOnly: true },
  { href: '/rti', label: 'RTI', mobileOnly: true },
];

export default function Header({ contact, centres = [] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(null);         // open dropdown id
  const [menu, setMenu] = useState(false);        // mobile menu
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const topbar = useRef(null), header = useRef(null), toggle = useRef(null), progress = useRef(null);
  const hoverT = useRef();

  const isMobile = () => toggle.current && toggle.current.offsetParent !== null;
  const setTopH = useCallback(() => {
    const h = isMobile() ? header.current?.offsetHeight : topbar.current?.offsetHeight;
    if (h) document.documentElement.style.setProperty('--top-h', h + 'px');
  }, []);

  // Close menus on navigation
  useEffect(() => { setOpen(null); setMenu(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; setTopH(); }, [menu, setTopH]);
  useEffect(() => { document.body.classList.toggle('scrolled', scrolled); const t = setTimeout(setTopH, 380); return () => clearTimeout(t); }, [scrolled, setTopH]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled((was) => (was ? y > 40 : y > 90));
        if (progress.current) progress.current.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
        setShowTop(y > 700);
        ticking = false;
      });
    };
    const onResize = () => { setTopH(); if (!isMobile()) setMenu(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setMenu((m) => { if (m) toggle.current?.focus(); return false; }); } };
    const onDoc = (e) => { if (!e.target.closest('.mainnav li')) setOpen(null); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onDoc);
    setTopH(); onScroll();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); document.removeEventListener('keydown', onKey); document.removeEventListener('click', onDoc); };
  }, [setTopH]);

  const isCurrent = (href) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'));
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <>
      <div className="progress" ref={progress} aria-hidden="true" />
      <div className="topbar" id="topbar" ref={topbar}>
        <header className="site-header" ref={header}>
          <div className="wrap">
            <Link className="brand" href="/" aria-label="Kerala Academy for Skills Excellence – Government of Keralam, home">
              <img src="/assets/kase-gok-keralam70-header.png" width={1458} height={264}
                alt="Government of Keralam emblem, KASE logo – Kerala Academy for Skills Excellence, Skill Development Mission of Government of Keralam – and Keralam 70 logo" />
            </Link>
            <div className="head-actions">
              {contact && (
                <div className="head-contact"><span>{contact.phone}</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
              )}
              <nav className="util-links" aria-label="Quick links">
                <Link href="/jobs" className={isCurrent('/jobs') ? 'current' : undefined} aria-current={isCurrent('/jobs') ? 'page' : undefined}>Jobs</Link>
                <Link href="/rti" className={isCurrent('/rti') ? 'current' : undefined} aria-current={isCurrent('/rti') ? 'page' : undefined}>RTI</Link>
              </nav>
              <button className="lang lang-top" type="button" onClick={() => toast('Malayalam version coming soon · മലയാളം പതിപ്പ് ഉടൻ')}>
                <span className="ml" lang="ml">മലയാളം</span>
              </button>
              <Link className={`btn ghost${isCurrent('/e-learning') ? ' is-current' : ''}`} href="/e-learning" aria-current={isCurrent('/e-learning') ? 'page' : undefined}>E-Learning</Link>
              <Link className={`btn${isCurrent('/partner') ? ' is-current' : ''}`} href="/partner" aria-current={isCurrent('/partner') ? 'page' : undefined}>Partner with us <Arrow size={16} className="arr" /></Link>
            </div>
            <button ref={toggle} className="menu-toggle" type="button" aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu} aria-controls="mainnav" onClick={() => { setTopH(); setMenu((m) => !m); }}><span /></button>
          </div>
        </header>
        <nav className={`mainnav${menu ? ' open' : ''}`} id="mainnav" aria-label="Main">
          <div className="wrap">
            <ul>
              {NAV.map((n0, i) => {
                const n = n0.centres ? { ...n0, match: '/centres-of-excellence', items:
                  centres.map((ce) => ({ href: `/centres-of-excellence/${ce.slug}`, label: ce.location ? `${ce.tab_label} – ${ce.location}` : ce.tab_label })),
                } : n0;
                if (!n.items) {
                  const cur = isCurrent(n.href);
                  return (
                    <li key={n.label} style={{ '--n': i }} className={n.mobileOnly ? 'mobile-only' : undefined}>
                      <Link className={`top${n.cls ? ' ' + n.cls : ''}${cur ? ' current' : ''}`} href={n.href} aria-current={cur ? 'page' : undefined}>{n.label}</Link>
                    </li>
                  );
                }
                const isCur = (x) => (x.exact ? pathname === x.href : isCurrent(x.href));
                const groupCur = n.items.some(isCur) || (n.match ? isCurrent(n.match) : false);
                const isOpen = open === n.id;
                return (
                  <li key={n.id} style={{ '--n': i }}
                    onPointerEnter={(e) => { if (e.pointerType !== 'mouse' || isMobile()) return; clearTimeout(hoverT.current); setOpen(n.id); }}
                    onPointerLeave={(e) => { if (e.pointerType !== 'mouse' || isMobile()) return; hoverT.current = setTimeout(() => setOpen((o) => (o === n.id ? null : o)), 160); }}>
                    <button className={`top${n.cls ? ' ' + n.cls : ''}${groupCur ? ' current' : ''}`} type="button" aria-expanded={isOpen}
                      aria-controls={`dd-${n.id}`} onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? null : n.id); }}>
                      {n.label} <Caret />
                    </button>
                    <div className={`dropdown${isOpen ? ' open' : ''}`} id={`dd-${n.id}`}>
                      {n.group && <div className="group">{n.group}</div>}
                      {n.items.map((x) => {
                        const cur = isCur(x);
                        return <Link key={x.href} href={x.href} className={cur ? 'current' : undefined} aria-current={cur ? 'page' : undefined}>{x.label}</Link>;
                      })}
                    </div>
                  </li>
                );
              })}
            </ul>
            <button className="lang lang-menu" type="button" onClick={() => toast('Malayalam version coming soon · മലയാളം പതിപ്പ് ഉടൻ')}>
              <span className="ml" lang="ml">മലയാളം</span>
            </button>
          </div>
        </nav>
      </div>
      <button className={`to-top${showTop ? ' show' : ''}`} type="button" aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })}>
        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 13V3M4 7l4-4 4 4" /></svg>
      </button>
    </>
  );
}
