import React, { useState } from 'react';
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
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');

  const specialties = ['All', ...DOCTORS.map((d) => d.specialty)];
  const filteredDoctors =
    selectedSpecialty === 'All'
      ? DOCTORS
      : DOCTORS.filter((d) => d.specialty === selectedSpecialty);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B85D43]">
          Medical Directory
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
          Our Doctors &amp; Clinic Registration.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#0F2942]/75">
          Verified Maharashtra Medical Council practitioners and statutory
          clinical establishment registration.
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
            className="clinic-btn-secondary inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E0D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2942]"
          >
            <FileText className="h-4 w-4 text-[#B85D43]" />
            View Registration Certificate
          </button>
        </div>
      </section>

      {/* Specialty Filter */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {specialties.map((spec) => {
          const active = selectedSpecialty === spec;
          return (
            <button
              key={spec}
              type="button"
              onClick={() => setSelectedSpecialty(spec)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                active
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-[#E5E0D8] bg-white text-[#0F2942]/75 hover:border-[#B85D43]/50 hover:text-[#0F2942]'
              }`}
            >
              {spec}
            </button>
          );
        })}
      </div>

      {/* Doctor Cards Grid */}
      <section className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredDoctors.map((doctor) => (
          <article
            key={doctor.slug}
            className="clinic-card group flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-5 sm:flex-row sm:gap-5"
          >
            <div className="shrink-0 overflow-hidden rounded-xl border border-[#E5E0D8] bg-[#FAF7F2] sm:w-44">
              <img
                src={doctor.photo}
                alt={doctor.name}
                className="aspect-[4/3] h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] sm:aspect-auto"
              />
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#0F2942]">
                    {doctor.name}
                  </h2>
                  <span className="text-sm font-bold text-[#0F2942]">
                    {doctor.consultationFee}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#B85D43]">
                  {doctor.specialty} · {doctor.experience}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  {doctor.qualification} · {doctor.mmcNumber}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#0F2942]/75">
                  {doctor.bio}
                </p>

                <p className="mt-3 text-xs text-[#0F2942]/65">
                  {doctor.schedule} · {doctor.languages.join(', ')}
                </p>
              </div>

              <a
                href={`/book?doctor=${doctor.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('book', doctor.slug);
                }}
                className="clinic-btn-primary mt-5 inline-flex w-full items-center justify-center rounded-md bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0F2942]/90"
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
