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
import {
  CLINIC_CONTACT,
  CLINIC_DEPARTMENTS,
  CLINIC_FAQS,
  CLINIC_TESTIMONIALS,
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
            <h1 className="text-4xl font-bold leading-[1.04] tracking-tight text-[#0F2942] sm:text-5xl lg:text-[3.5rem]">
              Healthcare
              <br />
              Made Human.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#0F2942]/75 sm:text-lg">
              Unhurried outpatient care with MMC-registered specialists,
              transparent INR fees, and support in English, मराठी, and हिंदी.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="clinic-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F2942]/90"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="clinic-btn-secondary inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E0D8] bg-white px-5 py-3 text-sm font-semibold text-[#0F2942]"
              >
                <Play className="h-3.5 w-3.5 fill-[#B85D43] text-[#B85D43]" />
                Inside the Clinic
              </button>
            </div>
          </div>

          {/* Right Photo */}
          <div className="group relative overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white lg:col-span-6">
            <img
              src="/images/consultation.jpg"
              alt="Doctor consulting with a patient at Carely Health Clinic"
              className="h-[340px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:h-[380px]"
            />

            <div className="absolute right-4 bottom-4 w-[240px] rounded-xl border border-[#E5E0D8] bg-white/95 p-4 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B85D43]">
                Next Available Slot
              </p>
              <p className="mt-1 text-sm font-bold text-[#0F2942]">
                Dr. Sara Khan
              </p>
              <p className="text-xs text-[#0F2942]/70">
                Cardiologist · Today, 10:30 AM
              </p>
              <button
                type="button"
                onClick={() => onNavigate('book', 'sara-khan')}
                className="clinic-btn-primary mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#0F2942] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0F2942]/90"
              >
                Book Slot
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Info Strip */}
      <section className="border-y border-[#E5E0D8] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#E5E0D8] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          <div className="flex items-center gap-3.5 py-5 sm:pr-6">
            <Clock className="h-5 w-5 shrink-0 text-[#B85D43]" />
            <div>
              <p className="text-sm font-bold text-[#0F2942]">
                {CLINIC_CONTACT.hours}
              </p>
              <p className="text-xs text-[#0F2942]/65">
                Walk-ins &amp; scheduled visits
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-5 sm:px-6">
            <PhoneCall className="h-5 w-5 shrink-0 text-[#B85D43]" />
            <div>
              <p className="text-sm font-bold text-[#0F2942]">
                {CLINIC_CONTACT.phone}
              </p>
              <p className="text-xs text-[#0F2942]/65">
                Care desk in EN, मराठी &amp; हिंदी
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-5 sm:pl-6">
            <MapPin className="h-5 w-5 shrink-0 text-[#B85D43]" />
            <div>
              <p className="text-sm font-bold text-[#0F2942]">
                24, Civil Lines, Nagpur
              </p>
              <p className="text-xs text-[#0F2942]/65">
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
            <h2 className="text-2xl font-bold text-[#0F2942] sm:text-3xl">
              Departments &amp; Outpatient Care
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#0F2942]/70">
              Standardized Clause 11(1) INR fees published upfront—no hidden
              charges.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rates')}
            className="cursor-pointer text-sm font-semibold text-[#B85D43] hover:underline"
          >
            View full rate list →
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLINIC_DEPARTMENTS.map((dept) => (
            <article
              key={dept.id}
              onClick={() => onNavigate('book')}
              className="clinic-card group flex cursor-pointer flex-col justify-between rounded-xl border border-[#E5E0D8] bg-white p-6"
            >
              <div>
                <h3 className="text-base font-bold text-[#0F2942] transition-colors group-hover:text-[#B85D43]">
                  {dept.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F2942]/70">
                  {dept.description}
                </p>
              </div>
              <p className="mt-5 text-xs font-semibold text-[#B85D43] transition-transform duration-200 group-hover:translate-x-1">
                Book consultation →
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Our Doctors */}
      <section className="border-y border-[#E5E0D8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-[#0F2942] sm:text-3xl">
                Our Doctors
              </h2>
              <p className="mt-2 text-sm text-[#0F2942]/70">
                Experienced, Maharashtra Medical Council registered physicians.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="cursor-pointer text-sm font-semibold text-[#B85D43] hover:underline"
            >
              Full medical directory →
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DOCTORS.map((doc) => (
              <article
                key={doc.slug}
                className="clinic-card group flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-[#FAF7F2] p-4"
              >
                <div>
                  <div className="overflow-hidden rounded-xl border border-[#E5E0D8] bg-white">
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0F2942]">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#B85D43]">
                    {doc.specialty}
                  </p>
                  <p className="mt-1 text-xs text-[#0F2942]/65">
                    {doc.qualification} · {doc.consultationFee}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('book', doc.slug)}
                  className="clinic-btn-primary mt-4 inline-flex w-full cursor-pointer items-center justify-center rounded-md bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F2942]/90"
                >
                  Book Appointment
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Stories & Questions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#0F2942]">
              What Patients Say
            </h2>
            <div className="mt-6 space-y-4">
              {CLINIC_TESTIMONIALS.slice(0, 2).map((review) => (
                <article
                  key={review.id}
                  className="rounded-xl border border-[#E5E0D8] bg-white p-5"
                >
                  <p className="text-sm leading-relaxed text-[#0F2942]/85">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#0F2942]">
                    {review.patientName}{' '}
                    <span className="font-normal text-[#0F2942]/60">
                      · {review.visitType}
                    </span>
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#0F2942]">
              Common Questions
            </h2>
            <div className="mt-6 divide-y divide-[#E5E0D8] rounded-xl border border-[#E5E0D8] bg-white">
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
                      <span className="text-sm font-semibold text-[#0F2942]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#B85D43] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-[#0F2942]/75">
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
      <section className="border-t border-[#E5E0D8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-[#0F2942]">
              Need an appointment or have a question?
            </h2>
            <p className="mt-1 text-sm text-[#0F2942]/70">
              Walk in daily from 08:30 AM – 08:30 PM at Civil Lines, Nagpur or
              call {CLINIC_CONTACT.phone}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="clinic-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F2942]/90"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rates')}
              className="clinic-btn-secondary cursor-pointer rounded-md border border-[#E5E0D8] bg-[#FAF7F2] px-5 py-2.5 text-sm font-semibold text-[#0F2942]"
            >
              Rates &amp; Charges
            </button>
          </div>
        </div>
      </section>

      {/* Clinic Video Story Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Carely Clinic Overview Video"
        >
          <div className="w-full max-w-xl rounded-lg border border-[#E5E0D8] bg-[#FAF7F2] p-6">
            <div className="flex items-start justify-between border-b border-[#E5E0D8] pb-3">
              <div>
                <h3 className="text-lg font-bold text-[#0F2942]">
                  Inside Carely Health Clinic
                </h3>
                <p className="text-xs text-[#0F2942]/65">
                  24, Civil Lines, Nagpur
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="cursor-pointer rounded-md border border-[#E5E0D8] bg-white p-1.5 text-[#0F2942]/70 hover:text-[#0F2942]"
                aria-label="Close video"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-md border border-[#E5E0D8] bg-white">
              <img
                src="/images/reception.jpg"
                alt="Carely Health Clinic reception preview"
                className="aspect-video w-full object-cover"
              />
              <div className="p-4 text-sm text-[#0F2942]/80">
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
