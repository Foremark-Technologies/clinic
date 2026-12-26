import React from 'react';
import { ArrowRight, HeartPulse, Stethoscope, Video } from 'lucide-react';
import { PageId } from '../types';

interface ServicesPageProps {
  onNavigate: (page: PageId, doctorSlug?: string) => void;
}

const SERVICE_CARDS = [
  {
    icon: Stethoscope,
    title: 'Primary & Preventative Care',
    description:
      'Comprehensive check-ups, chronic disease management, immunizations, and routine health screenings tailored to your long-term wellbeing.',
    actionPage: 'book' as PageId,
  },
  {
    icon: HeartPulse,
    title: 'Specialist Consultations',
    description:
      'Focused 30-minute appointments with board-certified physicians across Cardiology, Paediatrics, Internal Medicine, and Women’s Health.',
    actionPage: 'doctors' as PageId,
  },
  {
    icon: Video,
    title: '24/7 Virtual Telehealth',
    description:
      'Encrypted video consultations, digital prescription renewals, and trilingual care coordination from the comfort of your home.',
    actionPage: 'book' as PageId,
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* 2-Column Compact Hero */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B85D43]/30 bg-[#B85D43]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B85D43]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B85D43]" />
            CLINICAL SERVICES
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            Expert Healthcare Services Tailored to You.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0F2942]/75">
            Accessible, compassionate, and personalized care designed around
            your life. Consult board-certified specialists in person or from the
            comfort of your home.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2942]/90"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rates')}
              className="cursor-pointer rounded-md border border-[#E5E0D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2942] transition-colors hover:border-[#0F2942]/30"
            >
              View Rate List
            </button>
          </div>
        </div>

        <div>
          <img
            src="/images/consultation.jpg"
            alt="Doctor consulting with a patient at Carely Health Clinic"
            className="aspect-[16/10] w-full rounded-[16px] border border-[#E5E0D8] object-cover"
          />
        </div>
      </section>

      {/* 3-Column Service Cards */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-[12px] border border-[#E5E0D8] bg-white p-6"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E0D8] bg-[#FAF7F2] text-[#B85D43]">
                  <Icon className="h-5 w-5 stroke-[1.75]" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#0F2942]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#0F2942]/75">
                  {card.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(card.actionPage)}
                className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#B85D43] hover:underline"
              >
                Learn more
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
};
