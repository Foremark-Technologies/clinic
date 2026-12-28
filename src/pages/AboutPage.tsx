import React from 'react';
import {
  Accessibility,
  ArrowRight,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  PhoneCall,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_CONTACT, CLINIC_REGISTRATION } from '../data/clinicData';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Patient-First Care',
    description:
      'Every consultation and treatment plan is centered around your unique health needs and comfort.',
  },
  {
    icon: Receipt,
    title: 'Transparent & Itemised Billing',
    description:
      'Clear upfront pricing, itemised billing, and zero hidden costs across all procedures.',
  },
  {
    icon: Clock,
    title: 'Accessible Anytime',
    description:
      'Seamless online scheduling, telehealth, and comprehensive in-person medical care.',
  },
];

const AMENITIES = [
  {
    icon: Accessibility,
    title: 'Step-Free & Wheelchair Friendly',
    detail: 'Ground-floor access, wide corridors, and priority seating for senior citizens.',
  },
  {
    icon: ShieldCheck,
    title: 'Infection-Controlled Suites',
    detail: 'HEPA-filtered consultation rooms and strict clinical sterilization protocols.',
  },
  {
    icon: Receipt,
    title: 'UPI, Card & Cash Accepted',
    detail: 'Instant digital and printed Clause 11(1) itemised receipts for insurance claims.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      {/* 2-Column Hero Section */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--color-accent)]">
            About Carely
          </p>

          <h1 className="type-page-title mt-3 text-[var(--color-primary)]">
            Making Healthcare Compassionate &amp; Transparent.
          </h1>

          <p className="type-body mt-4 max-w-xl text-[var(--color-primary)]/75">
            Carely was founded to bridge the gap between medical excellence and
            deeply personal care. We are committed to building an accessible,
            transparent healthcare ecosystem where patient outcomes and trust
            come first.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="clinic-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
            >
              Meet Our Doctors
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rights')}
              className="clinic-btn-secondary cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)]"
            >
              Patients&apos; Rights Charter
            </button>
          </div>

          {/* Inline Stats with Thin Vertical Dividers */}
          <div className="mt-8 flex flex-wrap items-center gap-y-4 border-t border-[var(--color-border)] pt-6">
            <div className="pr-6">
              <p className="text-xl font-bold text-[var(--color-primary)]">20,000+</p>
              <p className="text-xs text-[var(--color-primary)]/65">Happy Patients</p>
            </div>
            <div className="border-l border-[var(--color-border)] px-6">
              <p className="text-xl font-bold text-[var(--color-primary)]">150+</p>
              <p className="text-xs text-[var(--color-primary)]/65">Verified Doctors</p>
            </div>
            <div className="border-l border-[var(--color-border)] pl-6">
              <p className="text-xl font-bold text-[var(--color-primary)]">98%</p>
              <p className="text-xs text-[var(--color-primary)]/65">Patient Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="group overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)]">
          <img
            src="/images/reception.jpg"
            alt="Carely Health Clinic reception lobby"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </section>

      {/* 3-Column Core Value Cards */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {VALUES.map((val, index) => {
          const Icon = val.icon;
          return (
            <div
              key={val.title}
              className={`clinic-card group rounded-xl border border-[var(--color-border)] p-6 ${
                index === 0
                  ? 'bg-[var(--color-surface)]'
                  : index === 1
                    ? 'bg-[var(--color-sage)]'
                    : 'bg-[var(--color-background)]'
              }`}
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-accent)] transition-colors duration-200 group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white">
                <Icon className="h-5 w-5 stroke-[1.75]" />
              </div>
              <h2 className="type-card-title mt-4 text-[var(--color-primary)]">
                {val.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-primary)]/75">
                {val.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Visit Us & Clinic Amenities */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-7">
          <span className="text-xs font-semibold uppercase text-[var(--color-accent)]">
            Visit Our Clinic
          </span>
          <h2 className="type-section-title mt-2 text-[var(--color-primary)]">
            Location, Hours &amp; Care Desk
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[var(--color-primary)]/60">
                  Address
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                  {CLINIC_REGISTRATION.address}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-primary)]/65">
                  {CLINIC_CONTACT.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[var(--color-primary)]/60">
                  OPD Hours
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                  {CLINIC_CONTACT.hours}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-primary)]/65">
                  {CLINIC_CONTACT.telehealthHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[var(--color-primary)]/60">
                  Phone &amp; Triage
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                  {CLINIC_CONTACT.phone}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-primary)]/65">
                  Urgent: {CLINIC_CONTACT.emergencyPhone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[var(--color-primary)]/60">
                  Email &amp; Medical Director
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                  {CLINIC_CONTACT.email}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-primary)]/65">
                  {CLINIC_REGISTRATION.medicalDirector}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-5">
          <span className="text-xs font-semibold uppercase text-[var(--color-accent)]">
            Clinic Standards
          </span>
          <h2 className="type-section-title mt-2 text-[var(--color-primary)]">
            Patient Amenities
          </h2>
          <div className="mt-5 space-y-4">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-accent)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--color-primary)]">
                      {item.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--color-primary)]/70">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
