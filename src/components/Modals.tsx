import React, { useState } from 'react';
import { FileCheck2, X } from 'lucide-react';
import { CLINIC_REGISTRATION } from '../data/clinicData';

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
