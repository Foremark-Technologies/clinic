import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Headset,
  Lock,
  Play,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, doctorSlug?: string) => void;
}

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Board-Certified Doctors',
    description: 'MMC-registered specialists.',
  },
  {
    icon: Headset,
    title: '24/7 Patient Support',
    description: 'EN, मराठी & हिंदी care desk.',
  },
  {
    icon: Lock,
    title: 'Secure & Confidential',
    description: 'Encrypted digital records.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Online Scheduling',
    description: 'Same-day clinic or video.',
  },
];

const AVATARS = [
  { initials: 'AS', bg: 'bg-[#0F2942] text-white' },
  { initials: 'RK', bg: 'bg-[#B85D43] text-white' },
  { initials: 'MP', bg: 'bg-[#E5E0D8] text-[#0F2942]' },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Compact 2-Column Hero Grid */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Column (~50%) */}
        <div className="flex flex-col items-start lg:col-span-6">
          <span className="mb-4 inline-flex items-center rounded-full border border-[#B85D43]/30 bg-[#B85D43]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#B85D43]">
            Better Care. Brighter Tomorrows.
          </span>

          <h1
            className="mb-4"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              color: '#0F2942',
              fontSize: 'clamp(3rem, 5.2vw, 4.75rem)',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
            }}
          >
            <span>Healthcare</span>
            <br />
            <span>Made Human.</span>
          </h1>

          <p className="mb-6 max-w-xl text-base leading-relaxed text-[#0F2942]/75 md:text-lg">
            Accessible, compassionate, and personalized care for you and your
            family. Connect with verified medical experts in person or online.
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2942]/90"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E0D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2942] transition-colors hover:border-[#0F2942]/30"
            >
              <Play className="h-3.5 w-3.5 fill-[#B85D43] text-[#B85D43]" />
              Watch Our Video
            </button>
          </div>

          {/* Inline Trust Row (3 overlapping avatars + text, no border box) */}
          <div className="mb-6 flex items-center gap-3">
            <div className="flex -space-x-2">
              {AVATARS.map((av) => (
                <span
                  key={av.initials}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#FAF7F2] text-[10px] font-bold ${av.bg}`}
                >
                  {av.initials}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#0F2942]/80 sm:text-sm">
              <span>20,000+ Happy Patients</span>
              <span className="text-[#0F2942]/40">•</span>
              <Star className="h-3.5 w-3.5 fill-[#B85D43] text-[#B85D43]" />
              <span className="font-semibold text-[#0F2942]">4.9 Rating</span>
            </div>
          </div>

          {/* Compact 4-Column Horizontal Feature Row (Icon + Title only) */}
          <div className="grid w-full grid-cols-2 gap-3.5 sm:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[#E5E0D8] bg-white px-3 py-4"
                >
                  <div className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#E5E0D8] bg-[#FAF7F2] text-[#B85D43]">
                    <Icon className="h-4 w-4 stroke-[1.75]" />
                  </div>
                  <h2 className="mt-2.5 text-xs font-bold leading-snug text-[#0F2942]">
                    {feature.title}
                  </h2>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (~50%): Photo with Overlays */}
        <div className="relative overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white lg:col-span-6">
          <img
            src="/images/consultation.jpg"
            alt="Doctor consulting with a patient at Carely Health Clinic"
            className="h-[380px] w-full object-cover sm:h-[440px]"
          />

          {/* Subtle 5.0 Rating Quote Pill (bottom-left) */}
          <div className="absolute bottom-4 left-4 max-w-[210px] rounded-lg border border-[#E5E0D8] bg-white/90 px-3 py-2 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-xs font-bold text-[#0F2942]">
              <Star className="h-3.5 w-3.5 fill-[#B85D43] text-[#B85D43]" />
              <span>5.0</span>
              <span className="font-normal text-[#0F2942]/60">Patient Review</span>
            </div>
            <p className="mt-0.5 text-[11px] leading-snug text-[#0F2942]/80">
              &ldquo;Clear, unhurried care and zero surprise fees.&rdquo;
            </p>
          </div>

          {/* Compact "Your Next Appointment" Card (bottom-right) */}
          <div className="absolute right-4 bottom-4 w-[225px] rounded-lg border border-[#E5E0D8] bg-white p-3.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B85D43]">
              Your Next Appointment
            </span>
            <p className="mt-1 text-sm font-bold text-[#0F2942]">
              Dr. Sara Khan
            </p>
            <p className="text-[11px] text-[#0F2942]/70">Cardiologist</p>
            <p className="mt-1 text-[11px] font-medium text-[#0F2942]/80">
              Mon, 12 Sep • 10:00 AM
            </p>
            <button
              type="button"
              onClick={() => onNavigate('book', 'sara-khan')}
              className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#0F2942] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F2942]/90"
            >
              Confirm Appointment
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Clinic Video Story Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Carely Clinic Overview Video"
        >
          <div className="w-full max-w-xl rounded-lg border border-[#E5E0D8] bg-[#FAF7F2] p-6">
            <div className="flex items-start justify-between border-b border-[#E5E0D8] pb-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B85D43]">
                  Clinic Walkthrough
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#0F2942]">
                  Inside Carely Health Clinic
                </h3>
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
