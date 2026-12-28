import React, { useState } from 'react';
import { CheckCircle2, FileCheck2, X } from 'lucide-react';
import { CLINIC_REGISTRATION } from '../data/clinicData';
import { useDoctors } from '../hooks/useDoctors';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  defaultDoctorId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  onClose,
  defaultDoctorId,
}) => {
  const { doctors } = useDoctors();
  const [doctorId, setDoctorId] = useState(defaultDoctorId || doctors[0]?.slug || '');
  const [date, setDate] = useState('2026-12-28');
  const [slot, setSlot] = useState('10:30 AM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const selectedDoctor = doctors.find((d) => d.slug === doctorId) || doctors[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-primary)]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book an Appointment"
    >
      <div className="w-full max-w-lg rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-6">
        <div className="flex items-start justify-between border-b border-[var(--color-border)] pb-4">
          <div>
            <span className="inline-block rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-2.5 py-0.5 text-xs font-semibold uppercase text-[var(--color-accent)]">
              Outpatient Booking
            </span>
            <h2 className="type-card-title mt-2 text-[var(--color-primary)]">
              Book an Appointment
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 text-[var(--color-primary)]/70 hover:text-[var(--color-primary)]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--color-accent)]" />
            <h3 className="type-card-title mt-3 text-[var(--color-primary)]">
              Appointment Confirmed
            </h3>
            <p className="mt-2 text-sm text-[var(--color-primary)]/75">
              {name || 'Patient'}, your visit with{' '}
              <span className="font-semibold text-[var(--color-primary)]">
                {selectedDoctor.name}
              </span>{' '}
              is scheduled for <span className="font-semibold">{date}</span> at{' '}
              <span className="font-semibold">{slot}</span>.
            </p>
            <p className="mt-2 text-xs text-[var(--color-primary)]/60">
              Standard OPD Fee: ₹500 (First Visit) · Written estimate provided prior to any procedure.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 cursor-pointer rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                Select Doctor
              </label>
              <select
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
              >
                {doctors.map((doc) => (
                  <option key={doc.slug} value={doc.slug}>
                    {doc.name} — {doc.specialty}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                  Time Slot
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                >
                  <option>09:30 AM</option>
                  <option>10:30 AM</option>
                  <option>12:00 PM</option>
                  <option>04:00 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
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
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4">
              <span className="text-xs text-[var(--color-primary)]/65">
                No advance fee required
              </span>
              <button
                type="submit"
                className="cursor-pointer rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export const LoginModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-primary)]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Patient Portal Login"
    >
      <div className="w-full max-w-md rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-6">
        <div className="flex items-start justify-between border-b border-[var(--color-border)] pb-4">
          <div>
            <span className="inline-block rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-2.5 py-0.5 text-xs font-semibold uppercase text-[var(--color-accent)]">
              Patient Portal
            </span>
            <h2 className="type-card-title mt-2 text-[var(--color-primary)]">
              Sign in to Carely
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              onClose();
            }}
            className="cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 text-[var(--color-primary)]/70 hover:text-[var(--color-primary)]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="py-5">
            <p className="text-sm text-[var(--color-primary)]/80">
              A 6-digit verification code has been sent to{' '}
              <span className="font-semibold text-[var(--color-primary)]">{phone}</span> for
              accessing your digital prescriptions, lab reports, and itemized bills.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                onClose();
              }}
              className="mt-5 w-full cursor-pointer rounded-md bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Return to Clinic
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-5 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                Registered Mobile Number or ABHA ID
              </label>
              <input
                type="text"
                required
                placeholder="+91 98230 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-primary)] focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full cursor-pointer rounded-md bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
            >
              Send One-Time Passcode
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const CertificateModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-primary)]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Clinic Registration Certificate"
    >
      <div className="w-full max-w-xl rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
        <div className="flex items-start justify-between border-b border-[var(--color-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="h-5 w-5 text-[var(--color-accent)]" />
            <span className="text-xs font-semibold uppercase text-[var(--color-accent)]">
              Official Establishment Record
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-background)] p-1.5 text-[var(--color-primary)]/70 hover:text-[var(--color-primary)]"
            aria-label="Close certificate"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] p-6">
          <p className="text-xs font-semibold uppercase text-[var(--color-primary)]/60">
            {CLINIC_REGISTRATION.registry}
          </p>
          <h3 className="type-section-title mt-1 text-[var(--color-primary)]">
            Certificate of Clinical Registration
          </h3>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-[var(--color-primary)]/60">Establishment Name</dt>
              <dd className="mt-0.5 font-semibold text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.clinicName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-primary)]/60">Registration Number</dt>
              <dd className="mt-0.5 font-semibold text-[var(--color-accent)]">
                {CLINIC_REGISTRATION.registrationNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-primary)]/60">Valid Until</dt>
              <dd className="mt-0.5 font-semibold text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.validUntil}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-primary)]/60">Date of Issue</dt>
              <dd className="mt-0.5 font-semibold text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.issuedDate}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[var(--color-primary)]/60">Registered Premises</dt>
              <dd className="mt-0.5 font-medium text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.address}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[var(--color-primary)]/60">Medical Director</dt>
              <dd className="mt-0.5 font-medium text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.medicalDirector}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
