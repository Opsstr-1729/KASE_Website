'use client';
import { useEffect, useRef, useState } from 'react';

/** Photo backdrop for the Centres of Excellence hero; shows the selected centre's campus photo (if it has one). */
export default function CoeHeroPhoto({ photos, initial }) {
  const [cur, setCur] = useState(initial);
  const ref = useRef(null);
  useEffect(() => {
    const on = (e) => { if (e.detail?.group === 'centre') setCur(e.detail.id); };
    window.addEventListener('kase:tab', on);
    return () => window.removeEventListener('kase:tab', on);
  }, []);
  const active = photos.some((p) => p.slug === cur);
  useEffect(() => { ref.current?.parentElement?.classList.toggle('has-photo', active); }, [active]);
  if (!photos.length) return null;
  return (
    <div ref={ref} className="coe-hero-photos">
      {photos.map((p) => (
        <img key={p.slug} src={p.url} alt={p.slug === cur ? p.alt : ''} aria-hidden={p.slug === cur ? undefined : true}
          className={p.slug === cur ? 'on' : ''} fetchPriority={p.slug === initial ? 'high' : 'low'} />
      ))}
    </div>
  );
}
