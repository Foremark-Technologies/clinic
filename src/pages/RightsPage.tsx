import React from 'react';
import {
  Ambulance,
  ClipboardCheck,
  Download,
  FileText,
  GitBranch,
  HeartHandshake,
  IndianRupee,
  Info,
  MessageSquareText,
  ShieldCheck,
  ShieldPlus,
  Users,
} from 'lucide-react';
import { IconBadge } from '../components/CareIcon';
import { CLINIC_REGISTRATION, PATIENTS_RIGHTS_CHARTER } from '../data/clinicData';
import { Language } from '../types';

interface RightsPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const COPY = {
  eyebrow: {
    en: 'SECTION 13 PATIENT CHARTER',
    mr: 'कलम १३ रुग्ण हक्क सनद',
    hi: 'धारा 13 रोगी अधिकार चार्टर',
  },
  title: {
    en: "Charter of Patients' Rights.",
    mr: 'रुग्णांच्या हक्कांची सनद.',
    hi: 'रोगियों के अधिकारों का चार्टर.',
  },
  subtitle: {
    en: 'Eleven statutory rights guaranteed to every patient visiting Carely Health Clinic, displayed in English, मराठी, and हिंदी.',
    mr: 'केअरली हेल्थ क्लिनिकमध्ये येणाऱ्या प्रत्येक रुग्णाला हमी दिलेले अकरा वैधानिक हक्क — इंग्रजी, मराठी आणि हिंदीमध्ये उपलब्ध.',
    hi: 'केयरली हेल्थ क्लिनिक में आने वाले प्रत्येक रोगी को गारंटीकृत ग्यारह वैधानिक अधिकार — अंग्रेजी, मराठी और हिंदी में।',
  },
  card12Title: {
    en: 'Download Trilingual Charter (PDF)',
    mr: 'त्रिभाषिक सनद डाउनलोड करा (PDF)',
    hi: 'त्रिभाषी चार्टर डाउनलोड करें (PDF)',
  },
  card12Desc: {
    en: 'Save or print the complete 11-point Section 13 Charter in English, मराठी, and हिंदी.',
    mr: 'संपूर्ण ११-कलमी सनद इंग्रजी, मराठी आणि हिंदीमध्ये जतन किंवा प्रिंट करा.',
    hi: 'संपूर्ण 11-सूत्री धारा 13 चार्टर अंग्रेजी, मराठी और हिंदी में सहेजें या प्रिंट करें।',
  },
  card12Btn: {
    en: 'Download PDF',
    mr: 'PDF डाउनलोड करा',
    hi: 'PDF डाउनलोड करें',
  },
};

const RIGHT_ICONS = {
  '01': Info,
  '02': FileText,
  '03': Ambulance,
  '04': ClipboardCheck,
  '05': ShieldCheck,
  '06': Users,
  '07': IndianRupee,
  '08': HeartHandshake,
  '09': ShieldPlus,
  '10': GitBranch,
  '11': MessageSquareText,
};

export const RightsPage: React.FC<RightsPageProps> = ({ language }) => {
  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Header & Intro */}
      <div className="no-print max-w-2xl">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--color-accent)]">
            {COPY.eyebrow[language]}
          </p>
          <span className="mt-2 block h-px w-[52px] bg-[var(--color-accent)]" />
        </div>
        <h1 className="type-page-title mt-4 text-[var(--color-primary)]">
          {COPY.title[language]}
        </h1>
        <p className="type-body mt-4 text-[var(--color-primary)]/75">
          {COPY.subtitle[language]}
        </p>
      </div>

      {/* Section 13 4-Column Grid: 11 Numbered Cards + 12th Soft-Terracotta PDF Card */}
      <section
        aria-label="Section 13 Patients Rights Grid"
        className="no-print mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {PATIENTS_RIGHTS_CHARTER.map((right) => {
          const Icon =
            RIGHT_ICONS[right.number as keyof typeof RIGHT_ICONS] || Info;

          return (
            <article
              key={right.number}
              className="clinic-card flex h-full flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 hover:bg-[var(--color-sage)]/40"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2.5">
                <span className="type-data text-sm font-bold text-[var(--color-accent)]">
                  {right.number}
                </span>
                <span className="text-xs font-semibold uppercase text-[var(--color-primary)]/45">
                  Section 13
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <IconBadge icon={Icon} size="compact" />
                <h2 className="type-card-title min-w-0 text-[var(--color-primary)]">
                  {right.title[language]}
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-primary)]/75 sm:text-sm">
                {right.description[language]}
              </p>
            </article>
          );
        })}

        {/* 12th Soft-Terracotta Download Card */}
        <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--color-sage)]/55 bg-[var(--color-sage)] p-5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--color-accent)]/20 pb-2.5">
              <span className="type-data text-sm font-bold text-[var(--color-accent)]">
                PDF
              </span>
              <span className="text-xs font-semibold uppercase text-[var(--color-accent)]">
                EN · मराठी · हिंदी
              </span>
            </div>
            <IconBadge icon={Download} className="mt-4" />
            <h2 className="type-card-title mt-3.5 text-[var(--color-primary)]">
              {COPY.card12Title[language]}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-primary)]/75 sm:text-sm">
              {COPY.card12Desc[language]}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]/90"
          >
            <Download className="h-4 w-4" />
            {COPY.card12Btn[language]}
          </button>
        </article>
      </section>

      {/* Print-only Trilingual Charter for PDF Export */}
      <div className="print-only hidden">
        <div className="border-b-2 border-[var(--color-primary)] pb-4">
          <h1 className="type-page-title text-[var(--color-primary)]">
            {CLINIC_REGISTRATION.clinicName} — Section 13 Charter of
            Patients&apos; Rights
          </h1>
          <p className="mt-1 text-xs text-[var(--color-primary)]/75">
            Reg: {CLINIC_REGISTRATION.registrationNumber} · Trilingual Edition
            (English / मराठी / हिंदी)
          </p>
        </div>

        <div className="mt-4 space-y-3">
          {PATIENTS_RIGHTS_CHARTER.map((right) => (
            <div
              key={right.number}
              className="print-break-avoid border border-[var(--color-border)] p-3 text-xs"
            >
              <div className="font-bold text-[var(--color-primary)]">
                {right.number}. {right.title.en} | {right.title.mr} |{' '}
                {right.title.hi}
              </div>
              <p className="mt-1">{right.description.en}</p>
              <p className="mt-1 text-[var(--color-primary)]/80">{right.description.mr}</p>
              <p className="mt-1 text-[var(--color-primary)]/80">{right.description.hi}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
