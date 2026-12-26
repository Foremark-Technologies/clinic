import React from 'react';
import { ArrowRight, HeartPulse, Stethoscope, Video } from 'lucide-react';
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

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B85D43]">
            Clinical Services
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            Expert Healthcare Tailored to You.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0F2942]/75">
            Consult board-certified specialists in person or online with
            upfront Clause 11(1) INR pricing.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="clinic-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F2942]/90"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rates')}
              className="clinic-btn-secondary cursor-pointer rounded-md border border-[#E5E0D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2942]"
            >
              View Rate List
            </button>
          </div>
        </div>

        <div className="group overflow-hidden rounded-[16px] border border-[#E5E0D8] bg-white">
          <img
            src="/images/consultation.jpg"
            alt="Doctor consulting with a patient at Carely Health Clinic"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </section>

      {/* 3-Column Core Care Modes */}
      <section className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              onClick={() => onNavigate(card.actionPage)}
              className="clinic-card group flex cursor-pointer flex-col justify-between rounded-xl border border-[#E5E0D8] bg-white p-6"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E0D8] bg-[#FAF7F2] text-[#B85D43] transition-colors duration-200 group-hover:border-[#B85D43] group-hover:bg-[#B85D43] group-hover:text-white">
                  <Icon className="h-5 w-5 stroke-[1.75]" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#0F2942]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#0F2942]/75">
                  {card.description}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B85D43] transition-transform duration-200 group-hover:translate-x-1">
                {card.actionLabel}
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          );
        })}
      </section>

      {/* Clean Editorial Fee & Department List */}
      <section className="mt-16 rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-[#E5E0D8] pb-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-[#0F2942]">
              Departments &amp; Diagnostics
            </h2>
            <p className="mt-1 text-sm text-[#0F2942]/70">
              Standardized outpatient consultation and on-site diagnostic fees.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rates')}
            className="cursor-pointer text-sm font-semibold text-[#B85D43] hover:underline"
          >
            Full Clause 11(1) Schedule →
          </button>
        </div>

        <div className="divide-y divide-[#E5E0D8]">
          {CLINIC_DEPARTMENTS.map((dept) => (
            <div
              key={dept.id}
              onClick={() => onNavigate('book')}
              className="group flex cursor-pointer flex-col justify-between gap-3 py-5 transition-colors hover:bg-[#FAF7F2]/60 sm:flex-row sm:items-center sm:px-3"
            >
              <div className="max-w-2xl">
                <h3 className="text-base font-bold text-[#0F2942] group-hover:text-[#B85D43]">
                  {dept.title}
                </h3>
                <p className="mt-1 text-sm text-[#0F2942]/70">
                  {dept.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-5">
                <span className="text-base font-bold text-[#0F2942]">
                  {dept.fee}
                </span>
                <span className="text-xs font-semibold text-[#B85D43] transition-transform duration-200 group-hover:translate-x-1">
                  Book →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
