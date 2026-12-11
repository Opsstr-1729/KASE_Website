import { Arrow } from './Icon';
import CoverImg from './CoverImg';
import { REVALIDATE_SECONDS, CONTENT_TAG, isLocalMode } from '@/lib/content';

/** Pulls the folder ID out of a Google Drive folder link (or accepts a bare ID). */
export function driveFolderId(link) {
  if (!link) return '';
  const m = String(link).match(/folders\/([A-Za-z0-9_-]{10,})/) || String(link).match(/[?&]id=([A-Za-z0-9_-]{10,})/);
  return m ? m[1] : /^[A-Za-z0-9_-]{10,}$/.test(link) ? link : '';
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

/** Reads month and year from a file name such as "April 2026.pdf", "Dec 2025" or "Annual Report 2023-24". */
export function dateFromName(name) {
  const n = name.toLowerCase();
  const years = [...n.matchAll(/\b(19|20)\d{2}\b/g)].map((m) => Number(m[0]));
  const year = years.length ? Math.max(...years) : 0;
  const mi = MONTHS.findIndex((m) => new RegExp(`\\b${m}[a-z]*\\b`).test(n));
  return { year, month: mi + 1 }; // month 0 = unknown
}

/** Lists the files in a public Drive folder via Google's embedded folder page. Returns [] if it can't. */
async function listFolder(id) {
  if (isLocalMode()) return [];
  try {
    const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (KASE website)' },
      next: { revalidate: REVALIDATE_SECONDS, tags: [CONTENT_TAG] },
    });
    if (!res.ok) return [];
    const html = await res.text();
    const items = [];
    for (const chunk of html.split('class="flip-entry"').slice(1)) {
      const fid = (chunk.match(/id="entry-([A-Za-z0-9_-]+)"/) || [])[1];
      const title = (chunk.match(/class="flip-entry-title">([^<]*)</) || [])[1];
      const href = (chunk.match(/href="([^"]+)"/) || [])[1] || '';
      if (!fid || !title) continue;
      const name = decode(title);
      items.push({ id: fid, name, isFolder: href.includes('/folders/'), ...dateFromName(name) });
    }
    return items;
  } catch {
    return [];
  }
}

const label = (name) => name.replace(/\.(pdf|docx?|pptx?|xlsx?)$/i, '');

/**
 * A public Google Drive folder shown as cover cards, newest first (by the month/year in each file name).
 * Falls back to Google's own folder view if the list can't be read.
 */
export default async function DriveFolder({ link, title = 'Google Drive folder', lede, groupByYear = false, includeFolders = false }) {
  const id = driveFolderId(link);
  if (!id) return null;
  const open = `https://drive.google.com/drive/folders/${id}`;
  const all = await listFolder(id);
  const files = all
    .filter((f) => includeFolders || !f.isFolder)
    .sort((a, b) => b.year - a.year || b.month - a.month || a.name.localeCompare(b.name));

  const groups = groupByYear
    ? files.reduce((g, f) => { const k = f.year || 'Other'; (g[k] ||= []).push(f); return g; }, {})
    : { all: files };
  const order = Object.keys(groups).sort((a, b) => (b === 'Other' ? -1 : a === 'Other' ? 1 : Number(b) - Number(a)));

  return (
    <section className="card panel-box drive-box" data-reveal="">
      <div className="drive-head">
        <div><h2>{title}</h2>{lede && <p className="lede">{lede}</p>}</div>
        <a className="btn ghost" href={open} target="_blank" rel="noopener noreferrer">Open in Google Drive <Arrow size={16} className="arr" /></a>
      </div>
      {files.length ? (
        order.map((k) => (
          <div key={k} className="drive-group">
            {groupByYear && <h3 className="drive-year">{k}</h3>}
            <ul className="drive-grid">
              {groups[k].map((f) => {
                const url = f.isFolder ? `https://drive.google.com/drive/folders/${f.id}` : `https://drive.google.com/file/d/${f.id}/view`;
                return (
                  <li key={f.id}>
                    <a className="drive-card" href={url} target="_blank" rel="noopener noreferrer">
                      <span className="drive-cover">
                        <span className="drive-type" aria-hidden="true">{f.isFolder ? 'Folder' : 'PDF'}</span>
                        {!f.isFolder && <CoverImg src={`https://drive.google.com/thumbnail?id=${f.id}&sz=w480`} />}
                      </span>
                      <span className="drive-name">{label(f.name)}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))
      ) : (
        <iframe className="drive-frame" title={title} src={`https://drive.google.com/embeddedfolderview?id=${id}#grid`} loading="lazy" />
      )}
    </section>
  );
}
