import React from 'react';
import { FileText } from 'lucide-react';
import { CLINIC_REGISTRATION, DOCTORS } from '../data/clinicData';
import { PageId } from '../types';

interface DoctorsPageProps {
  onOpenCertificate: () => void;
  onNavigate: (page: PageId, doctorSlug?: string) => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({
  onOpenCertificate,
  onNavigate,
}) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header & Intro */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#B85D43]/30 bg-[#B85D43]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B85D43]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B85D43]" />
          MEDICAL DIRECTORY &amp; CREDENTIALS
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
          Our Doctors
          <br />
          &amp; Clinic Registration.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#0F2942]/75">
          Verified medical practitioners and clinical establishment registration
          in compliance with statutory standards.
        </p>
      </div>

      {/* Clinic Registration Strip */}
      <section
        aria-label="Clinic Registration Details"
        className="mt-9 rounded-xl border border-[#E5E0D8] bg-white p-5"
      >
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="grid flex-1 grid-cols-1 divide-y divide-[#E5E0D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="py-2 lg:py-0 lg:pr-5">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                Clinic Name
              </span>
              <p className="mt-1 text-sm font-bold text-[#0F2942]">
                {CLINIC_REGISTRATION.clinicName}
              </p>
            </div>
            <div className="py-2 lg:px-5 lg:py-0">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                Registration No.
              </span>
              <p className="mt-1 font-mono text-sm font-bold text-[#0F2942]">
                {CLINIC_REGISTRATION.registrationNumber}
              </p>
            </div>
            <div className="py-2 lg:px-5 lg:py-0">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                Issuing Authority
              </span>
              <p className="mt-1 text-sm font-semibold text-[#0F2942]">
                {CLINIC_REGISTRATION.registry}
              </p>
            </div>
            <div className="py-2 lg:px-5 lg:py-0">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                Valid Through
              </span>
              <p className="mt-1 text-sm font-bold text-[#0F2942]">
                {CLINIC_REGISTRATION.validUntil}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCertificate}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E0D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2942] transition-colors hover:border-[#0F2942]/40"
          >
            <FileText className="h-4 w-4 text-[#0F2942]" />
            View Registration Certificate
          </button>
        </div>
      </section>

      {/* 3-Column Doctor Cards Grid */}
      <section className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
        {DOCTORS.map((doctor) => (
          <article
            key={doctor.slug}
            className="flex flex-col rounded-2xl border border-[#E5E0D8] bg-white p-4"
          >
            <img
              src={doctor.photo}
              alt={doctor.name}
              className="aspect-video w-full rounded-xl object-cover object-top"
            />

            <div className="mt-4 flex flex-1 flex-col justify-between">
              <div>
                <h2 className="text-[18px] font-bold text-[#0F2942]">
                  {doctor.name}
                </h2>
                <p className="mt-1 text-sm text-[#334155]">
                  {doctor.qualification} • {doctor.specialty}
                </p>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  Reg. No. {doctor.mmcNumber}
                </p>
              </div>

              <a
                href={`/book?doctor=${doctor.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('book', doctor.slug);
                }}
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2942]/90"
              >
                Book Appointment →
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
