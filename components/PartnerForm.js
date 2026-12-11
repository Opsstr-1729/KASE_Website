'use client';
import { useRef, useState } from 'react';
import { Arrow } from './Icon';
import { browserSupabase } from '@/lib/supabase-browser';
import { toast } from './ToastHost';

const CHECKS = {
  name: (v) => v.trim().length > 1,
  userType: (v) => !!v,
  requirement: (v) => !!v,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  phone: (v) => v.replace(/\D/g, '').length >= 10,
  message: (v) => v.trim().length > 9,
  consent: (v) => v === true,
};
const EMPTY = { name: '', userType: '', organisation: '', designation: '', requirement: '', email: '', phone: '', district: '', country: 'Keralam, India', message: '', consent: false };

export default function PartnerForm({ options, canSubmit }) {
  const [f, setF] = useState(EMPTY);
  const [bad, setBad] = useState({});
  const [state, setState] = useState('form'); // form | sending | done
  const [doneMsg, setDoneMsg] = useState('');
  const refs = useRef({});
  const doneRef = useRef(null);

  const set = (k) => (e) => { const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value; setF((s) => ({ ...s, [k]: v })); if (bad[k]) setBad((b) => ({ ...b, [k]: !CHECKS[k](v) })); };
  const check = (k) => () => { if (CHECKS[k] && (f[k] || bad[k])) setBad((b) => ({ ...b, [k]: !CHECKS[k](f[k]) })); };
  const individual = /Student|Trainer/.test(f.userType);

  async function submit(e) {
    e.preventDefault();
    const errs = Object.fromEntries(Object.keys(CHECKS).map((k) => [k, !CHECKS[k](f[k])]));
    setBad(errs);
    const first = Object.keys(CHECKS).find((k) => errs[k]);
    if (first) { refs.current[first]?.focus(); return; }
    const sb = canSubmit ? browserSupabase() : null;
    let sent = false;
    if (sb) {
      setState('sending');
      const { error } = await sb.from('enquiries').insert({
        name: f.name.trim(), user_type: f.userType, organisation: f.organisation.trim(), designation: f.designation.trim(),
        requirement: f.requirement, email: f.email.trim(), phone: f.phone.trim(), district: f.district.trim(),
        country: f.country.trim(), message: f.message.trim(),
      });
      if (error) { setState('form'); toast('Sorry, your enquiry could not be sent. Please try again or email kase.kerala@gmail.com.'); return; }
      sent = true;
    }
    setDoneMsg(sent
      ? `Thank you, ${f.name.trim()}. Your enquiry about “${f.requirement}” has been received. The KASE team will contact you at ${f.email.trim()}.`
      : 'Your details were checked successfully. This preview isn’t connected to the database, so the enquiry was not sent.');
    setState('done');
    setTimeout(() => doneRef.current?.focus(), 50);
  }

  const field = (k, label, input, opts = {}) => (
    <div className={`field${opts.full ? ' full' : ''}${bad[k] ? ' invalid' : ''}`}>
      <label htmlFor={`pf-${k}`} id={opts.labelId}>{label}{opts.req && <> <span className="req">*</span></>}</label>
      {input}
      {opts.hint && <span className="hint">{opts.hint}</span>}
      {opts.err && <span className="err">{opts.err}</span>}
    </div>
  );
  const common = (k, extra = {}) => ({ id: `pf-${k}`, name: k, value: f[k], onChange: set(k), onBlur: check(k), ref: (el) => (refs.current[k] = el), 'aria-invalid': bad[k] ? 'true' : undefined, ...extra });

  if (state === 'done') {
    return (
      <div className="done" style={{ display: 'block' }} role="status" tabIndex={-1} ref={doneRef}>
        <div className="ico"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12l5 5 9-10" /></svg></div>
        <h2>Thank you</h2>
        <p>{doneMsg}</p>
        <button className="btn ghost" type="button" onClick={() => { setF(EMPTY); setBad({}); setState('form'); }}>Submit another enquiry</button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} onReset={() => { setF(EMPTY); setBad({}); }}>
      <h2 id="pf-h" style={{ margin: '0 0 6px', fontSize: 'clamp(24px,2.4vw,30px)' }}>Your details</h2>
      <p className="lede" style={{ marginBottom: 22 }}>Fields marked <span className="req">*</span> are required.</p>
      <div className="pform">
        {field('name', 'Full name', <input {...common('name', { autoComplete: 'name', required: true })} />, { req: true, err: 'Please enter your name.' })}
        {field('userType', 'I am a / We are', (
          <select {...common('userType', { required: true })}><option value="">Select user type</option>{(options.user_types || []).map((t) => <option key={t}>{t}</option>)}</select>
        ), { req: true, err: 'Please choose a user type.' })}
        {field('organisation', individual ? 'Institution / Current employer (optional)' : 'Organisation / Institution name',
          <input {...common('organisation', { autoComplete: 'organization' })} />, { full: true, hint: 'Leave blank if you are applying as an individual.' })}
        {field('designation', 'Designation', <input {...common('designation', { autoComplete: 'organization-title' })} />)}
        {field('requirement', 'Nature of requirement', (
          <select {...common('requirement', { required: true })}><option value="">Select nature of requirement</option>{(options.requirements || []).map((t) => <option key={t}>{t}</option>)}</select>
        ), { req: true, err: 'Please choose the nature of your requirement.' })}
        {field('email', 'Email', <input {...common('email', { type: 'email', autoComplete: 'email', required: true })} />, { req: true, err: 'Please enter a valid email address.' })}
        {field('phone', 'Phone', <input {...common('phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+91', required: true })} />, { req: true, err: 'Please enter a valid phone number.' })}
        {field('district', 'District / City', <><input {...common('district', { list: 'districts', autoComplete: 'address-level2' })} /><datalist id="districts">{(options.districts || []).map((d) => <option key={d} value={d} />)}</datalist></>)}
        {field('country', 'State / Country', <input {...common('country', { autoComplete: 'country-name' })} />)}
        {field('message', 'Tell us more', (
          <textarea {...common('message', { required: true, maxLength: 2000, placeholder: 'Briefly describe your organisation and how you would like to work with KASE.' })} />
        ), { full: true, req: true, hint: `${f.message.length} / 2000 characters`, err: 'Please add a short description.' })}
        <div className={`field full${bad.consent ? ' invalid' : ''}`}>
          <label className="check"><input type="checkbox" id="pf-consent" checked={f.consent} onChange={set('consent')} ref={(el) => (refs.current.consent = el)} aria-invalid={bad.consent ? 'true' : undefined} />
            <span>I agree that KASE may contact me about this enquiry using the details above. <span className="req">*</span></span></label>
          <span className="err">Please confirm so we can contact you.</span>
        </div>
        <div className="form-actions">
          <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Submit enquiry'} <Arrow size={16} className="arr" /></button>
          <button className="btn ghost" type="reset">Clear form</button>
        </div>
      </div>
    </form>
  );
}
