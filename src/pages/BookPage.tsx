import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import { PageId } from '../types';

interface BookPageProps {
  initialDoctorSlug?: string;
  onNavigate: (page: PageId) => void;
}

export const BookPage: React.FC<BookPageProps> = ({
  initialDoctorSlug,
  onNavigate,
}) => {
  const [doctorSlug, setDoctorSlug] = useState(
    initialDoctorSlug || DOCTORS[0].slug
  );
  const [visitMode, setVisitMode] = useState<'in-clinic' | 'telehealth'>(
    'in-clinic'
  );
  const [date, setDate] = useState('2026-12-28');
  const [slot, setSlot] = useState('10:30 AM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (
      initialDoctorSlug &&
      DOCTORS.some((doc) => doc.slug === initialDoctorSlug)
    ) {
      setDoctorSlug(initialDoctorSlug);
    }
  }, [initialDoctorSlug]);

  const selectedDoctor =
    DOCTORS.find((doc) => doc.slug === doctorSlug) || DOCTORS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <button
        type="button"
        onClick={() => onNavigate('doctors')}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#0F2942]/70 hover:text-[#0F2942]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Doctors
      </button>

      <div className="mt-5 rounded-lg border border-[#E5E0D8] bg-white p-6 sm:p-8">
        <span className="inline-flex items-center rounded-full border border-[#B85D43]/30 bg-[#B85D43]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B85D43]">
          Appointment Scheduling
        </span>
        <h1 className="mt-3 text-2xl font-bold text-[#0F2942] sm:text-3xl">
          Book an Appointment
        </h1>
        <p className="mt-2 text-sm text-[#0F2942]/70">
          Transparent Clause 11(1) INR consultation fees apply. No advance
          deposit required.
        </p>

        {submitted ? (
          <div className="mt-6 rounded-md border border-[#E5E0D8] bg-[#FAF7F2] p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#B85D43]" />
            <h2 className="mt-3 text-lg font-bold text-[#0F2942]">
              Appointment Confirmed
            </h2>
            <p className="mt-2 text-sm text-[#0F2942]/80">
              {name || 'Patient'}, your{' '}
              <span className="font-semibold">
                {visitMode === 'in-clinic' ? 'In-Clinic' : 'Telehealth'}
              </span>{' '}
              consultation with{' '}
              <span className="font-semibold text-[#0F2942]">
                {selectedDoctor.name}
              </span>{' '}
              ({selectedDoctor.specialty}) is booked for{' '}
              <span className="font-semibold">{date}</span> at{' '}
              <span className="font-semibold">{slot}</span>.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="cursor-pointer rounded-md border border-[#E5E0D8] bg-white px-4 py-2 text-sm font-semibold text-[#0F2942]"
              >
                Book Another
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="cursor-pointer rounded-md bg-[#0F2942] px-5 py-2 text-sm font-semibold text-white"
              >
                Return Home
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F2942]/70">
                Doctor
              </label>
              <select
                value={doctorSlug}
                onChange={(e) => setDoctorSlug(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#E5E0D8] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#0F2942] focus:border-[#0F2942] focus:outline-none"
              >
                {DOCTORS.map((doc) => (
                  <option key={doc.slug} value={doc.slug}>
                    {doc.name} — {doc.specialty} ({doc.mmcNumber})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#0F2942]/70">
                Consultation Mode
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setVisitMode('in-clinic')}
                  className={`cursor-pointer rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    visitMode === 'in-clinic'
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : 'border-[#E5E0D8] bg-[#FAF7F2] text-[#0F2942]'
                  }`}
                >
                  In-Clinic Visit
                </button>
                <button
                  type="button"
                  onClick={() => setVisitMode('telehealth')}
                  className={`cursor-pointer rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    visitMode === 'telehealth'
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : 'border-[#E5E0D8] bg-[#FAF7F2] text-[#0F2942]'
                  }`}
                >
                  24/7 Virtual Telehealth
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F2942]/70">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="mt-1.5 w-full rounded-md border border-[#E5E0D8] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#0F2942] focus:border-[#0F2942] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F2942]/70">
                  Time Slot
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#E5E0D8] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#0F2942] focus:border-[#0F2942] focus:outline-none"
                >
                  <option>09:30 AM</option>
                  <option>10:30 AM</option>
                  <option>12:00 PM</option>
                  <option>04:00 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F2942]/70">
                  Patient Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#E5E0D8] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#0F2942] focus:border-[#0F2942] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F2942]/70">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98230 00000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#E5E0D8] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#0F2942] focus:border-[#0F2942] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#E5E0D8] pt-5">
              <span className="text-xs text-[#0F2942]/65">
                Standard INR fee displayed upfront · Itemised receipt provided
              </span>
              <button
                type="submit"
                className="cursor-pointer rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F2942]/90"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
