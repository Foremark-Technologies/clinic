import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { CLINIC_REGISTRATION } from '../data/clinicData';
import { DoctorPortrait } from '../components/DoctorPortrait';
import { useDoctors } from '../hooks/useDoctors';
import { PageId } from '../types';

interface DoctorsPageProps {
  onOpenCertificate: () => void;
  onNavigate: (page: PageId, doctorSlug?: string) => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({
  onOpenCertificate,
  onNavigate,
}) => {
  const { doctors } = useDoctors();
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');

  const specialties = ['All', ...Array.from(new Set(doctors.map((d) => d.specialty)))];
  const filteredDoctors =
    selectedSpecialty === 'All'
      ? doctors
      : doctors.filter((d) => d.specialty === selectedSpecialty);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase text-[var(--color-accent)]">
          Medical Directory
        </p>
        <h1 className="type-page-title mt-3 text-[var(--color-primary)]">
          Our Doctors &amp; Clinic Registration.
        </h1>
        <p className="type-body mt-4 text-[var(--color-primary)]/75">
          Verified Maharashtra Medical Council practitioners and statutory
          clinical establishment registration.
        </p>
      </div>

      {/* Clinic Registration Strip */}
      <section
        aria-label="Clinic Registration Details"
        className="mt-9 rounded-xl border border-[var(--color-sage)]/55 bg-[var(--color-sage)] p-5"
      >
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="grid flex-1 grid-cols-1 divide-y divide-[var(--color-border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="py-2 lg:py-0 lg:pr-5">
              <span className="text-xs font-medium uppercase text-[var(--color-muted)]">
                Clinic Name
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.clinicName}
              </p>
            </div>
            <div className="py-2 lg:px-5 lg:py-0">
              <span className="text-xs font-medium uppercase text-[var(--color-muted)]">
                Registration No.
              </span>
              <p className="type-data mt-1 text-sm font-bold text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.registrationNumber}
              </p>
            </div>
            <div className="py-2 lg:px-5 lg:py-0">
              <span className="text-xs font-medium uppercase text-[var(--color-muted)]">
                Issuing Authority
              </span>
              <p className="mt-1 text-sm font-semibold text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.registry}
              </p>
            </div>
            <div className="py-2 lg:px-5 lg:py-0">
              <span className="text-xs font-medium uppercase text-[var(--color-muted)]">
                Valid Through
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                {CLINIC_REGISTRATION.validUntil}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCertificate}
            className="clinic-btn-secondary inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)]"
          >
            <FileText className="h-4 w-4 text-[var(--color-accent)]" />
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
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)]/75 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-primary)]'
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
            className="clinic-card group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:gap-5"
          >
            <div className="shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] sm:w-44 sm:self-stretch">
              <DoctorPortrait
                src={doctor.photo}
                name={doctor.name}
                className="aspect-[4/3] h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] sm:aspect-auto"
              />
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="type-card-title text-[var(--color-primary)]">
                    {doctor.name}
                  </h2>
                  <span className="text-sm font-bold text-[var(--color-primary)]">
                    {doctor.consultationFee}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[var(--color-accent)]">
                  {doctor.experience ? `${doctor.specialty} · ${doctor.experience}` : doctor.specialty}
                </p>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {doctor.qualification} · {doctor.mmcNumber}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-primary)]/75">
                  {doctor.bio}
                </p>

                <p className="mt-3 text-xs text-[var(--color-primary)]/65">
                  {doctor.schedule} · {doctor.languages.join(', ')}
                </p>
              </div>

              <a
                href={`/book?doctor=${doctor.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('book', doctor.slug);
                }}
                className="clinic-btn-primary mt-5 inline-flex w-full items-center justify-center rounded-md bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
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
