import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';
import { useDoctors } from '../hooks/useDoctors';
import { PageId } from '../types';

interface BookPageProps {
  initialDoctorSlug?: string;
  onNavigate: (page: PageId) => void;
}

const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '12:00 PM',
  '04:00 PM',
  '06:00 PM',
  '07:30 PM',
];

export const BookPage: React.FC<BookPageProps> = ({
  initialDoctorSlug,
  onNavigate,
}) => {
  const { doctors } = useDoctors();
  const [doctorSlug, setDoctorSlug] = useState(
    initialDoctorSlug || doctors[0]?.slug || ''
  );
  const [visitMode, setVisitMode] = useState<'in-clinic' | 'telehealth'>(
    'in-clinic'
  );
  const [date, setDate] = useState('2026-12-28');
  const [slot, setSlot] = useState('10:30 AM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (
      initialDoctorSlug &&
      doctors.some((doc) => doc.slug === initialDoctorSlug)
    ) {
      setDoctorSlug(initialDoctorSlug);
    } else if (!doctors.some((doc) => doc.slug === doctorSlug) && doctors[0]) {
      setDoctorSlug(doctors[0].slug);
    }
  }, [initialDoctorSlug, doctors, doctorSlug]);

  const selectedDoctor =
    doctors.find((doc) => doc.slug === doctorSlug) || doctors[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <button
        type="button"
        onClick={() => onNavigate('doctors')}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--color-primary)]/70 transition-colors hover:text-[var(--color-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Doctors
      </button>

      <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Booking Form */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-8">
          <p className="text-xs font-semibold uppercase text-[var(--color-accent)]">
            Appointment Scheduling
          </p>
          <h1 className="type-page-title mt-2 text-[var(--color-primary)]">
            Book an Appointment
          </h1>
          <p className="type-body mt-2 text-[var(--color-primary)]/70">
            Transparent Clause 11(1) INR consultation fees apply. Zero advance
            deposit required.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-sage)] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--color-accent)]" />
              <h2 className="type-card-title mt-3 text-[var(--color-primary)]">
                Appointment Confirmed
              </h2>
              <p className="mt-2 text-sm text-[var(--color-primary)]/80">
                {name || 'Patient'}, your{' '}
                <span className="font-semibold">
                  {visitMode === 'in-clinic' ? 'In-Clinic' : 'Telehealth'}
                </span>{' '}
                consultation with{' '}
                <span className="font-semibold text-[var(--color-primary)]">
                  {selectedDoctor.name}
                </span>{' '}
                ({selectedDoctor.specialty}) is booked for{' '}
                <span className="font-semibold">{date}</span> at{' '}
                <span className="font-semibold">{slot}</span>.
              </p>
              <p className="mt-2 text-xs text-[var(--color-primary)]/65">
                Estimated Consultation Fee: {selectedDoctor.consultationFee} ·
                Payable at clinic or via UPI after consultation.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="clinic-btn-secondary cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)]"
                >
                  Book Another
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="clinic-btn-primary cursor-pointer rounded-md bg-[var(--color-primary)] px-5 py-2 text-sm font-semibold text-white"
                >
                  Return Home
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                  Doctor
                </label>
                <select
                  value={doctorSlug}
                  onChange={(e) => setDoctorSlug(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                >
                  {doctors.map((doc) => (
                    <option key={doc.slug} value={doc.slug}>
                      {doc.name} — {doc.specialty} ({doc.consultationFee})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                  Consultation Mode
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVisitMode('in-clinic')}
                    className={`cursor-pointer rounded-md border px-4 py-2.5 text-sm font-semibold transition-all ${
                      visitMode === 'in-clinic'
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)] hover:border-[var(--color-accent)]/50'
                    }`}
                  >
                    In-Clinic Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitMode('telehealth')}
                    className={`cursor-pointer rounded-md border px-4 py-2.5 text-sm font-semibold transition-all ${
                      visitMode === 'telehealth'
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)] hover:border-[var(--color-accent)]/50'
                    }`}
                  >
                    24/7 Virtual Telehealth
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                  Available Time Slots
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {TIME_SLOTS.map((t) => {
                    const active = slot === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSlot(t)}
                        className={`cursor-pointer rounded-md border px-2 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                            : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)] hover:border-[var(--color-accent)]/50'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                    Patient Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Aarav Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98230 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                  Reason for Visit (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Briefly describe symptoms, follow-up, or checkup needs..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center">
                <span className="text-xs text-[var(--color-primary)]/65">
                  Standard INR fee displayed upfront · Itemised receipt provided
                </span>
                <button
                  type="submit"
                  className="clinic-btn-primary cursor-pointer rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
                >
                  Confirm Appointment
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Appointment Summary Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-xl border border-[var(--color-border)] bg-[var(--color-sage)] p-6">
            <span className="text-xs font-semibold uppercase text-[var(--color-accent)]">
              Visit Summary
            </span>

            <div className="mt-4 flex items-center gap-3.5 border-b border-[var(--color-border)] pb-4">
              <img
                src={selectedDoctor.photo}
                alt={selectedDoctor.name}
                className="h-14 w-14 rounded-xl border border-[var(--color-border)] object-cover object-top"
              />
              <div>
                <h2 className="type-card-title text-[var(--color-primary)]">
                  {selectedDoctor.name}
                </h2>
                <p className="text-xs text-[var(--color-primary)]/70">
                  {selectedDoctor.specialty} · {selectedDoctor.experience}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                  {selectedDoctor.mmcNumber}
                </p>
              </div>
            </div>

            <div className="type-secondary mt-4 space-y-2.5 text-[var(--color-primary)]/80">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[var(--color-primary)]/60">
                  <Calendar className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  Date &amp; Slot
                </span>
                <span className="font-semibold text-[var(--color-primary)]">
                  {date} · {slot}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[var(--color-primary)]/60">
                  <Clock className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  Mode
                </span>
                <span className="font-semibold text-[var(--color-primary)]">
                  {visitMode === 'in-clinic' ? 'In-Clinic (Civil Lines)' : 'Video Telehealth'}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                <span className="font-semibold text-[var(--color-primary)]">
                  Consultation Fee
                </span>
                <span className="type-body-sm font-bold text-[var(--color-primary)]">
                  {selectedDoctor.consultationFee}
                </span>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-[var(--color-border)] bg-[var(--color-sage)] p-3.5 text-xs leading-relaxed text-[var(--color-primary)]/75">
              <p className="flex items-center gap-1.5 font-semibold text-[var(--color-primary)]">
                <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                Clause 11(1) Price Guarantee
              </p>
              <p className="mt-1">
                No advance payment required. Any follow-up within 7 days is
                ₹300. Need help? Call {CLINIC_CONTACT.phone}.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
