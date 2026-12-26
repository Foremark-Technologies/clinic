import React from 'react';
import { ArrowRight, Clock, HeartHandshake, Receipt } from 'lucide-react';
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

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* 2-Column Hero Section */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B85D43]/30 bg-[#B85D43]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B85D43]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B85D43]" />
            ABOUT CARELY
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            Making Healthcare Compassionate &amp; Transparent.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0F2942]/75">
            Carely was founded to bridge the gap between medical excellence and
            deeply personal care. We are committed to building an accessible,
            transparent healthcare ecosystem where patient outcomes and trust
            come first.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2942]/90"
            >
              Meet Our Doctors
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="cursor-pointer rounded-md border border-[#E5E0D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2942] transition-colors hover:border-[#0F2942]/30"
            >
              View Clinic Credentials
            </button>
          </div>

          {/* Inline Stats with Thin Vertical Dividers */}
          <div className="mt-8 flex flex-wrap items-center gap-y-4 border-t border-[#E5E0D8] pt-6">
            <div className="pr-6">
              <p className="text-xl font-bold text-[#0F2942]">20,000+</p>
              <p className="text-xs text-[#0F2942]/65">Happy Patients</p>
            </div>
            <div className="border-l border-[#E5E0D8] px-6">
              <p className="text-xl font-bold text-[#0F2942]">150+</p>
              <p className="text-xs text-[#0F2942]/65">Verified Doctors</p>
            </div>
            <div className="border-l border-[#E5E0D8] pl-6">
              <p className="text-xl font-bold text-[#0F2942]">98%</p>
              <p className="text-xs text-[#0F2942]/65">Patient Satisfaction</p>
            </div>
          </div>
        </div>

        <div>
          <img
            src="/images/reception.jpg"
            alt="Carely Health Clinic reception lobby"
            className="aspect-[16/10] w-full rounded-[16px] border border-[#E5E0D8] object-cover"
          />
        </div>
      </section>

      {/* 3-Column Core Value Cards */}
      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {VALUES.map((val) => {
          const Icon = val.icon;
          return (
            <div
              key={val.title}
              className="rounded-xl border border-[#E5E0D8] bg-white p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E0D8] bg-[#FAF7F2] text-[#B85D43]">
                <Icon className="h-5 w-5 stroke-[1.75]" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#0F2942]">
                {val.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0F2942]/75">
                {val.description}
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
};
