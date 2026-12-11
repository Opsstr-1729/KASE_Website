import { getContent, pageMeta, isLocalMode, hasSupabase } from '@/lib/content';
import PageHero from '@/components/PageHero';
import PartnerForm from '@/components/PartnerForm';

export const revalidate = 300;
export const metadata = { title: 'Partner with KASE' };

export default async function PartnerPage() {
  const c = await getContent();
  const meta = pageMeta(c, 'partner', 'Partner with KASE');
  const contact = c.settings.contact || {};
  return (
    <section className="view" id="v-partner">
      <PageHero title={meta.title} parent={meta.parent} intro={meta.intro} />
      <div className="wrap page-body">
        <div className="partner-layout">
          <section className="card panel-box" aria-labelledby="pf-h">
            <PartnerForm options={c.settings.form_options || {}} canSubmit={hasSupabase() && !isLocalMode()} />
          </section>
          <aside className="side" aria-label="Ways to partner">
            <h3>Ways to partner with KASE</h3>
            <ul>
              <li>Set up or run a Centre of Excellence</li>
              <li>Get your courses accredited by KASE</li>
              <li>Hire trained, certified candidates</li>
              <li>Offer internships and On-the-Job Training</li>
              <li>Join as a PMKVY Training Centre</li>
              <li>Collaborate on international skilling</li>
            </ul>
            <h3>Contact</h3>
            <p>{contact.org}{(contact.address || []).map((l) => <span key={l}><br />{l}</span>)}</p>
            {contact.phone && <p>Phone: {contact.phone}</p>}
            {contact.email && <p>Email: <a href={`mailto:${contact.email}`}>{contact.email}</a></p>}
          </aside>
        </div>
      </div>
    </section>
  );
}
