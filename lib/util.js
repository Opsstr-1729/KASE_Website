// Small helpers shared by server and client components.

export const isExternal = (u) => /^https?:\/\//i.test(u || '');
export const extProps = (u) => (isExternal(u) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export const initials = (n = '') =>
  n.replace(/^(Shri|Smt|Dr|Kum)\.\s*/, '').split(/\s+/).filter((w) => /^[A-Z]/.test(w) && w.length > 1)
    .slice(0, 2).map((w) => w[0]).join('') || n[0] || '';

export const fmtDate = (d) => {
  if (!d) return '';
  const [y, m, dd] = String(d).slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, dd || 1).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const inr = (n) => Number(n || 0).toLocaleString('en-IN');

export const byDateDesc = (a, b) => String(b.published_on || '').localeCompare(String(a.published_on || ''));
