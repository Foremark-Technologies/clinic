import { useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Phone } from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';
import { useDoctors } from '../hooks/useDoctors';
import { managementOrigin } from '../staff';
import type { PageId } from '../types';

interface BookPageProps {
  initialDoctorSlug?: string;
  onNavigate: (page: PageId) => void;
}

const input = 'mt-1.5 block min-w-0 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm font-normal focus:border-[var(--color-accent)] focus:outline-[var(--color-accent)]';
const label = 'block min-w-0 text-sm font-semibold text-[var(--color-primary)]';
const primary = 'clinic-btn-primary inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90 disabled:opacity-60';
const indiaDate = () => new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());

export function BookPage({ initialDoctorSlug, onNavigate }: BookPageProps) {
  const { doctors, loading } = useDoctors();
  const [doctorId, setDoctorId] = useState<number>();
  const doctor = doctors.find(d => d.id === doctorId && d.id) ??
    doctors.find(d => d.slug === initialDoctorSlug) ?? doctors[0];
  const [mode, setMode] = useState('in-clinic');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const attempt = useRef<{ content: string; key: string } | undefined>(undefined);
  const success = useRef<HTMLHeadingElement>(null);
  const instant = new Date(date + 'T' + time + ':00+05:30');
  const preferred = date && time ? instant.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit',
  }) + ' IST' : '';
  const modeName = mode === 'telehealth' ? 'Video' : 'In clinic';
  const available = !loading && !!doctor?.id;
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (submitted) success.current?.focus({ preventScroll: true });
  }, [submitted]);

  async function request(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !available) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name')).trim();
    const phone = String(data.get('phone')).replace(/[ ()-]/g, '');
    if (!name) return setError('Enter the patient’s name.');
    if (!/^(\+91)?\d{10}$/.test(phone)) return setError('Enter a 10-digit mobile number.');
    if (!(instant.getTime() > Date.now())) return setError('Choose a future date and time in India.');
    setBusy(true);
    setError('');
    try {
      const fields = { name, phone, mode, doctor_id: doctor.id, requested_date: date, requested_time: time,
        note: String(data.get('note')).trim() };
      const content = JSON.stringify(fields);
      if (attempt.current?.content !== content) attempt.current = { content, key: crypto.randomUUID() };
      const response = await fetch(managementOrigin + '/api/public/appointment-requests', {
        method: 'POST', credentials: 'omit', signal: AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, submission_id: attempt.current.key }),
      });
      if (response.status === 409) {
        setError('These details were not saved. Call reception to check or change an earlier request.');
        return;
      }
      const result = await response.json();
      if (response.status !== 202 || result.received !== true) {
        setError(typeof result.error === 'string' ? result.error : 'Could not send this request. Please try again.');
        return;
      }
      attempt.current = undefined;
      setSubmitted(true);
    } catch {
      setError('We couldn’t verify delivery. Please retry with the same details or call the clinic.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <button type="button" onClick={() => onNavigate('doctors')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)]/80">
        <ArrowLeft size={16} /> Back to doctors
      </button>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-8 lg:col-span-8">
          {submitted ? (
            <div role="status">
              <CheckCircle2 className="mb-5 text-[var(--color-accent)]" size={32} />
              <h1 ref={success} tabIndex={-1} className="type-page-title text-[var(--color-primary)]">Request received</h1>
              <p className="type-body mt-3">You requested a visit with {doctor.name} for <strong>{preferred}</strong>.</p>
              <p className="type-body mt-3">The clinic will call to agree on a time. Your appointment is pending until that call.</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button type="button" className={primary} onClick={() => onNavigate('home')}>Return home</button>
                <button type="button" className="text-sm font-semibold" onClick={() => {
                  setSubmitted(false); setDate(''); setTime(''); setMode('in-clinic');
                }}>Request another visit</button>
              </div>
            </div>
          ) : <>
            <h1 className="type-page-title text-[var(--color-primary)]">Request an appointment</h1>
            <p className="type-body mt-3 text-[var(--color-primary)]/80">Choose a preferred time. Reception will call to confirm it or suggest another time.</p>
            {loading ? <p role="status" className="mt-6">Checking the doctor list…</p> :
              !available ? <div role="alert" className="mt-6">
                Online requests are currently unavailable. Call {CLINIC_CONTACT.phone} or{' '}
                <button type="button" className="underline" onClick={() => location.reload()}>try again</button>.
              </div> :
              <form className="mt-6" onSubmit={request} onChange={() => setError('')}>
                <fieldset disabled={busy} className="min-w-0 space-y-5">
                  <label className={label}>Doctor
                    <select className={input} value={doctor.id} onChange={e => setDoctorId(Number(e.target.value))}>
                      {doctors.map(d => <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}
                    </select>
                  </label>
                  <fieldset>
                    <legend className={label}>Visit type</legend>
                    <div className="mt-2 flex gap-5 text-sm">
                      {['in-clinic','telehealth'].map(value => <label className="flex items-center gap-2" key={value}>
                        <input type="radio" className="accent-[var(--color-accent)]" name="mode" checked={mode === value}
                          onChange={() => setMode(value)} value={value} />
                        {value === 'in-clinic' ? 'In clinic' : 'Video'}
                      </label>)}
                    </div>
                  </fieldset>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className={label}>Preferred date
                      <input name="date" type="date" min={indiaDate()} className={input} required value={date}
                        onChange={e => setDate(e.target.value)} />
                    </label>
                    <label className={label}>Preferred time (IST)
                      <input name="time" type="time" className={input} required value={time}
                        onChange={e => setTime(e.target.value)} />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className={label}>Patient’s full name
                      <input name="name" autoComplete="name" className={input} maxLength={120} required />
                    </label>
                    <label className={label}>Callback number
                      <input name="phone" autoComplete="tel" className={input} type="tel" placeholder="10-digit mobile number" maxLength={20} required />
                    </label>
                  </div>
                  <label className={label}>Note for reception (optional)
                    <textarea className={input} rows={2} maxLength={300} name="note" placeholder="For example, please call after 2 pm." />
                  </label>
                  {error && <p role="alert" className="text-sm font-medium text-red-800">{error}</p>}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
                    <p className="max-w-xs text-xs leading-relaxed text-[var(--color-primary)]/75">Demo only. Use fictional contact details and leave out medical information.</p>
                    <button className={primary} type="submit">{busy ? 'Sending…' : 'Send request'} <ArrowRight size={16} /></button>
                  </div>
                </fieldset>
              </form>}
          </>}
        </section>
        <aside className="min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-4">
          {available && <>
            <div className="flex items-center gap-4">
              <img className="h-16 w-16 rounded-xl object-cover object-top" alt="" src={doctor.photo} />
              <div><h2 className="type-card-title">{doctor.name}</h2><p className="text-sm">{doctor.specialty}</p></div>
            </div>
            <dl className="my-5 space-y-3 border-y border-[var(--color-border)] py-5 text-sm">
              <div className="flex justify-between gap-3"><dt>Visit type</dt><dd>{modeName}</dd></div>
              <div className="flex justify-between gap-3"><dt>Consultation fee</dt><dd className="font-semibold">{doctor.consultationFee}</dd></div>
              {preferred && <div className="flex items-start gap-2"><Calendar size={17} /><dt className="sr-only">Requested time</dt><dd>{preferred}</dd></div>}
            </dl>
            {doctor.schedule && <p className="mb-5 text-sm leading-relaxed">{doctor.schedule}</p>}
          </>}
          <p className="font-semibold">Prefer to call?</p>
          <a className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--color-accent)]" href={'tel:' + CLINIC_CONTACT.phone.replace(/ /g, '')}>
            <Phone size={16} /> {CLINIC_CONTACT.phone}
          </a>
        </aside>
      </div>
    </div>
  );
}
