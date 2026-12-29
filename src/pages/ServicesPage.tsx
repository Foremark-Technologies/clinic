import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  FileText,
  HeartPulse,
  Languages,
  MessageSquareText,
  ShieldCheck,
  Stethoscope,
  Video,
  Wallet,
} from 'lucide-react';
import { DepartmentIconBadge, IconBadge } from '../components/CareIcon';
import { CLINIC_DEPARTMENTS } from '../data/clinicData';
import { PageId } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageId, doctorSlug?: string) => void;
}

const SERVICE_CARDS = [
  {
    icon: Stethoscope,
    title: 'Primary & Preventative Care',
    description:
      'Comprehensive check-ups, chronic disease management, immunizations, and routine health screenings.',
    actionPage: 'book' as PageId,
    actionLabel: 'Book Primary Care',
  },
  {
    icon: HeartPulse,
    title: 'Specialist Consultations',
    description:
      'Focused 30-minute appointments across Cardiology, Pediatrics, Internal Medicine, and Dermatology.',
    actionPage: 'doctors' as PageId,
    actionLabel: 'Meet Specialists',
  },
  {
    icon: Video,
    title: '24/7 Virtual Telehealth',
    description:
      'Encrypted video consultations, digital prescriptions, and trilingual care coordination from home.',
    actionPage: 'book' as PageId,
    actionLabel: 'Schedule Video Visit',
  },
];

const PATIENT_CARE_FEATURES = [
  {
    icon: CalendarCheck,
    title: 'Easy Appointments',
    description:
      'Request an in-clinic or video visit. Reception will call to confirm your time.',
    actionPage: 'book' as PageId,
    actionLabel: 'Request an appointment',
  },
  {
    icon: Wallet,
    title: 'Transparent Charges',
    description:
      'Standardized Clause 11(1) fees are published upfront, with itemised receipts.',
    actionPage: 'rates' as PageId,
    actionLabel: 'View rates & charges',
  },
  {
    icon: Languages,
    title: 'Language Assistance',
    description:
      'Care desk, doctors, rate charts and Patients’ Rights information are available in English, मराठी and हिंदी.',
  },
  {
    icon: ShieldCheck,
    title: 'Patients’ Rights',
    description:
      'Know your statutory rights to information, consent, privacy, safety and transparent care.',
    actionPage: 'rights' as PageId,
    actionLabel: 'Read Patients’ Rights',
  },
  {
    icon: MessageSquareText,
    title: 'Complaints & Feedback',
    description:
      'A clear grievance process supports time-bound review and written resolution.',
  },
  {
    icon: FileText,
    title: 'Medical Records',
    description:
      'Request copies of clinical case papers, diagnostic reports and itemised bills.',
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--color-accent)]">
            Clinical Services
          </p>
          <h1 className="type-page-title mt-3 text-[var(--color-primary)]">
            Expert Healthcare Tailored to You.
          </h1>
          <p className="type-body mt-4 max-w-xl text-[var(--color-primary)]/75">
            Consult board-certified specialists in person or online with
            upfront Clause 11(1) INR pricing.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="clinic-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rates')}
              className="clinic-btn-secondary cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)]"
            >
              View Rate List
            </button>
          </div>
        </div>

        <div className="group overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)]">
          <img
            src="/images/consultation.jpg"
            alt="Doctor consulting with a patient at Carely Health Clinic"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </section>

      {/* 3-Column Core Care Modes */}
      <section className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICE_CARDS.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              onClick={() => onNavigate(card.actionPage)}
              className={`clinic-card group flex cursor-pointer flex-col justify-between rounded-xl border border-[var(--color-border)] p-6 ${
                index === 0
                  ? 'bg-[var(--color-surface)]'
                  : index === 1
                    ? 'bg-[var(--color-sage)]'
                    : 'bg-[var(--color-background)]'
              }`}
            >
              <div>
                <IconBadge
                  icon={Icon}
                  className="transition-colors duration-200 group-hover:border-[var(--color-accent)]"
                />
                <h2 className="type-card-title mt-4 text-[var(--color-primary)]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-primary)]/75">
                  {card.description}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] transition-transform duration-200 group-hover:translate-x-1">
                {card.actionLabel}
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          );
        })}
      </section>

      {/* Clean Editorial Fee & Department List */}
      <section className="mt-16 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="type-section-title text-[var(--color-primary)]">
              Departments &amp; Diagnostics
            </h2>
            <p className="mt-1 text-sm text-[var(--color-primary)]/70">
              Standardized outpatient consultation and on-site diagnostic fees.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rates')}
            className="cursor-pointer text-sm font-semibold text-[var(--color-accent)] hover:underline"
          >
            Full Clause 11(1) Schedule →
          </button>
        </div>

        <div className="divide-y divide-[var(--color-border)]">
          {CLINIC_DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => onNavigate('book')}
                className="group flex w-full cursor-pointer flex-col gap-4 py-5 text-left transition-colors hover:bg-[var(--color-background)]/70 focus-visible:bg-[var(--color-background)] sm:flex-row sm:items-center sm:px-3"
              >
                <DepartmentIconBadge departmentId={dept.id} />

                <span className="min-w-0 flex-1">
                  <span className="type-card-title block text-[var(--color-primary)] group-hover:text-[var(--color-accent)]">
                    {dept.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[var(--color-muted)]">
                    {dept.description}
                  </span>
                </span>

                <span className="flex shrink-0 items-center justify-between gap-5 sm:justify-end">
                  <span className="text-base font-bold text-[var(--color-primary)]">
                    {dept.fee}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-accent)] transition-transform duration-200 group-hover:translate-x-1">
                    Book →
                  </span>
                </span>
              </button>
            ))}
        </div>
      </section>

      {/* Patient Care */}
      <section className="mt-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase text-[var(--color-accent)]">
            Patient Care
          </p>
          <h2 className="type-section-title mt-2 text-[var(--color-primary)]">
            Care that stays clear, comfortable and accessible.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            Practical support before, during and after your visit.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PATIENT_CARE_FEATURES.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="clinic-card flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
              >
                <IconBadge icon={Icon} />
                <h3 className="type-card-title mt-4 text-[var(--color-primary)]">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
                  {feature.description}
                </p>
                {feature.actionPage && (
                  <button
                    type="button"
                    onClick={() => onNavigate(feature.actionPage)}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    {feature.actionLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
