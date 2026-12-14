// Simple one-colour brand marks for the footer social links (drawn in currentColor).
const PATHS = {
  facebook: <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3Z" fill="currentColor" />,
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  x: <path d="M17.5 3.5h3l-6.6 7.5 7.7 9.5h-6l-4.7-6-5.4 6h-3l7.1-8L2.4 3.5h6.1l4.3 5.5 4.7-5.5Zm-1 15.3h1.7L7.6 5.1H5.8l10.7 13.7Z" fill="currentColor" />,
  youtube: (
    <g>
      <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8Z" fill="currentColor" />
      <path d="m10 15 5.2-3L10 9v6Z" fill="var(--soc-bg, #0A4458)" />
    </g>
  ),
  linkedin: <path d="M6.9 8.7H3.6V20h3.3V8.7ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.5 13.6c0-3-1.6-5.2-4.4-5.2-1.4 0-2.4.7-2.9 1.5V8.7H10V20h3.3v-5.9c0-1.5.6-2.6 2-2.6 1.3 0 1.9 1 1.9 2.6V20h3.3v-6.4Z" fill="currentColor" />,
};

export default function SocialIcon({ name, fallback }) {
  const p = PATHS[name];
  if (!p) return <>{fallback}</>;
  return <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false">{p}</svg>;
}
