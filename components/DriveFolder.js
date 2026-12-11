import { Arrow } from './Icon';

/** Pulls the folder ID out of a Google Drive folder link (or accepts a bare ID). */
export function driveFolderId(link) {
  if (!link) return '';
  const m = String(link).match(/folders\/([A-Za-z0-9_-]{10,})/) || String(link).match(/[?&]id=([A-Za-z0-9_-]{10,})/);
  return m ? m[1] : /^[A-Za-z0-9_-]{10,}$/.test(link) ? link : '';
}

/** Live view of a public Google Drive folder. New files added in Drive appear automatically. */
export default function DriveFolder({ link, title = 'Google Drive folder', lede }) {
  const id = driveFolderId(link);
  if (!id) return null;
  const open = `https://drive.google.com/drive/folders/${id}`;
  return (
    <section className="card panel-box drive-box" data-reveal="">
      <div className="drive-head">
        <div><h2>{title}</h2><p className="lede">{lede || 'Click any issue to open or download it. New issues appear here as soon as they are added to the folder.'}</p></div>
        <a className="btn ghost" href={open} target="_blank" rel="noopener noreferrer">Open in Google Drive <Arrow size={16} className="arr" /></a>
      </div>
      <iframe className="drive-frame" title={title} src={`https://drive.google.com/embeddedfolderview?id=${id}#grid`} loading="lazy" />
    </section>
  );
}
