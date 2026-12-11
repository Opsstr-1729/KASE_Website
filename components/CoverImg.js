'use client';
import { useState } from 'react';

/** Cover image that quietly disappears if it fails to load, leaving the placeholder behind it. */
export default function CoverImg({ src }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setOk(false)} />;
}
