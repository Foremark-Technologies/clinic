import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  PhoneCall,
  Play,
  X,
} from 'lucide-react';
import { DepartmentIconBadge } from '../components/CareIcon';
import {
  CLINIC_CONTACT,
  CLINIC_DEPARTMENTS,
  CLINIC_FAQS,
  CLINIC_REGISTRATION,
  DOCTORS,
} from '../data/clinicData';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, doctorSlug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [videoOpen, setVideoOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-11">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <h1 className="type-page-title text-[var(--color-primary)]">
              Healthcare
              <br />
              <span className="italic text-[var(--color-accent)]">Made Human.</span>
            </h1>

            <p className="type-body max-w-lg text-[var(--color-primary)]/75">
              Unhurried outpatient care with MMC-registered specialists,
              transparent INR fees, and support in English, मराठी, and हिंदी.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="clinic-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="clinic-btn-secondary inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)]"
              >
                <Play className="h-3.5 w-3.5 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                Inside the Clinic
              </button>
            </div>
          </div>

          {/* Right Photo */}
          <div className="relative lg:col-span-6">
            <div
              className="absolute -right-3 -bottom-3 h-[85%] w-[92%] rounded-lg bg-[var(--color-sage)]"
              aria-hidden="true"
          {/* Right Photo (clean, unobstructed) */}
          <div className="overflow-hidden rounded-lg border border-[#E5E0D8] bg-white lg:col-span-6">
            <img
              src="/images/hero-consultation.jpg"
              alt="Doctor consulting with a patient at Carely Health Clinic"
              className="h-[340px] w-full object-cover sm:h-[380px]"
            />
            <div className="relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
              <img
                src="/images/consultation.jpg"
                alt="Doctor consulting with a patient at Carely Health Clinic"
                className="h-[340px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Info Strip */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-sage)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[var(--color-border)] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          <div className="flex items-center gap-3.5 py-5 sm:pr-6">
            <Clock className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
            <div>
              <p className="text-sm font-bold text-[var(--color-primary)]">
                {CLINIC_CONTACT.hours}
              </p>
              <p className="text-xs text-[var(--color-primary)]/65">
                Walk-ins &amp; scheduled visits
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-5 sm:px-6">
            <PhoneCall className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
            <div>
              <p className="text-sm font-bold text-[var(--color-primary)]">
                {CLINIC_CONTACT.phone}
              </p>
              <p className="text-xs text-[var(--color-primary)]/65">
                Care desk in EN, मराठी &amp; हिंदी
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-5 sm:pl-6">
            <MapPin className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
            <div>
              <p className="text-sm font-bold text-[var(--color-primary)]">
                24, Civil Lines, Nagpur
              </p>
              <p className="text-xs text-[var(--color-primary)]/65">
                {CLINIC_CONTACT.landmark}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments & Transparent Rates */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="type-section-title text-[var(--color-primary)]">
              Departments &amp; Outpatient Care
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--color-primary)]/70">
              Standardized Clause 11(1) INR fees published upfront—no hidden
              charges.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rates')}
            className="cursor-pointer text-sm font-semibold text-[var(--color-accent)] hover:underline"
          >
            View full rate list →
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] bg-[var(--color-surface)] md:grid-cols-2 md:divide-x md:divide-y-0">
          {CLINIC_DEPARTMENTS.map((dept, index) => (
            <article
              key={dept.id}
              onClick={() => onNavigate('book')}
              className={`group flex cursor-pointer items-start justify-between gap-4 p-6 transition-colors hover:bg-[var(--color-background)]/70 ${
                index >= 2 ? 'md:border-t md:border-[var(--color-border)]' : ''
              }`}
              className={`group flex cursor-pointer items-start justify-between gap-4 p-6 transition-colors hover:bg-[#FAF7F2]/70 ${index >= 2 ? 'md:border-t md:border-[#E5E0D8]' : ''
                }`}
            >
              <div className="flex min-w-0 gap-3.5">
                <DepartmentIconBadge
                  departmentId={dept.id}
                  size="small"
                />
                <div>
                  <h3 className="type-card-title text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)]">
                    {dept.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                    {dept.description}
                  </p>
                </div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]/35 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-accent)]" />
            </article>
          ))}
        </div>
      </section>

      {/* Our Doctors */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="type-section-title text-[var(--color-primary)]">
                Our Doctors
              </h2>
              <p className="mt-2 text-sm text-[var(--color-primary)]/70">
                Experienced, Maharashtra Medical Council registered physicians.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="cursor-pointer text-sm font-semibold text-[var(--color-accent)] hover:underline"
            >
              Full medical directory →
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DOCTORS.map((doc) => (
              <article
                key={doc.slug}
                className="clinic-card group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-4"
              >
                <div>
                  <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="type-card-title mt-4 text-[var(--color-primary)]">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-[var(--color-accent)]">
                    {doc.specialty}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-primary)]/65">
                    {doc.qualification} · {doc.consultationFee}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('book', doc.slug)}
                  className="clinic-btn-primary mt-4 inline-flex w-full cursor-pointer items-center justify-center rounded-md bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary)]/90"
                >
                  Book Appointment
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Standards & Questions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-section-title text-[var(--color-primary)]">
              Clinical Governance &amp; Transparency
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-primary)]/70">
              Carely operates in full compliance with Maharashtra Clinical
              Establishments standards—ensuring published rates, written
              consent, and itemised billing on every visit.
            </p>
            <dl className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] bg-[var(--color-surface)] text-sm">
              <div className="flex items-center justify-between px-4 py-3.5">
                <dt className="text-[var(--color-primary)]/65">Establishment Reg. No.</dt>
                <dd className="type-data font-semibold text-[var(--color-primary)]">
                  {CLINIC_REGISTRATION.registrationNumber}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3.5">
                <dt className="text-[var(--color-primary)]/65">Medical Director</dt>
                <dd className="font-semibold text-[var(--color-primary)]">
                  Dr. Ananya Deshmukh
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3.5">
                <dt className="text-[var(--color-primary)]/65">Patient Charter</dt>
                <dd>
                  <button
                    type="button"
                    onClick={() => onNavigate('rights')}
                    className="cursor-pointer font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    11 Statutory Rights →
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <h2 className="type-section-title text-[var(--color-primary)]">
              Common Questions
            </h2>
            <div className="mt-6 divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              {CLINIC_FAQS.slice(0, 4).map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="type-body-sm font-semibold text-[var(--color-primary)]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--color-accent)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        className={`h-4 w-4 shrink-0 text-[#B85D43] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="type-body-sm px-5 pb-4 text-[var(--color-primary)]/75">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Footer Appointment & Help Strip */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-sage)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="type-card-title text-[var(--color-primary)]">
              Need an appointment or have a question?
            </h2>
            <p className="mt-1 text-sm text-[var(--color-primary)]/70">
              Walk in daily from 08:30 AM – 08:30 PM at Civil Lines, Nagpur or
              call {CLINIC_CONTACT.phone}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="clinic-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rates')}
              className="clinic-btn-secondary cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)]"
            >
              Rates &amp; Charges
            </button>
          </div>
        </div>
      </section>

      {/* Clinic Video Story Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-primary)]/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Carely Clinic Overview Video"
        >
          <div className="w-full max-w-xl rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-6">
            <div className="flex items-start justify-between border-b border-[var(--color-border)] pb-3">
              <div>
                <h3 className="type-card-title text-[var(--color-primary)]">
                  Inside Carely Health Clinic
                </h3>
                <p className="text-xs text-[var(--color-primary)]/65">
                  24, Civil Lines, Nagpur
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 text-[var(--color-primary)]/70 hover:text-[var(--color-primary)]"
                aria-label="Close video"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
              <img
                src="/images/reception.jpg"
                alt="Carely Health Clinic reception preview"
                className="aspect-video w-full object-cover"
              />
              <div className="p-4 text-sm text-[var(--color-primary)]/80">
                Calm reception, unhurried consultations, and transparent Clause
                11(1) INR billing in English, मराठी, and हिंदी.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
