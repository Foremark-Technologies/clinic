import React from 'react';
import { Download } from 'lucide-react';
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

export const RightsPage: React.FC<RightsPageProps> = ({ language }) => {
  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header & Intro */}
      <div className="no-print max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#B85D43]/30 bg-[#B85D43]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B85D43]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B85D43]" />
          {COPY.eyebrow[language]}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
          {COPY.title[language]}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#0F2942]/75">
          {COPY.subtitle[language]}
        </p>
      </div>

      {/* Section 13 4-Column Grid: 11 Numbered Cards + 12th Soft-Terracotta PDF Card */}
      <section
        aria-label="Section 13 Patients Rights Grid"
        className="no-print mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {PATIENTS_RIGHTS_CHARTER.map((right) => (
          <article
            key={right.number}
            className="flex flex-col rounded-xl border border-[#E5E0D8] bg-white p-5"
          >
            <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-2.5">
              <span className="font-mono text-sm font-bold text-[#B85D43]">
                {right.number}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F2942]/45">
                Section 13
              </span>
            </div>
            <h2 className="mt-3.5 text-base font-bold text-[#0F2942]">
              {right.title[language]}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#0F2942]/75 sm:text-sm">
              {right.description[language]}
            </p>
          </article>
        ))}

        {/* 12th Soft-Terracotta Download Card */}
        <article className="flex flex-col justify-between rounded-xl border border-[#B85D43]/30 bg-[#B85D43]/10 p-5">
          <div>
            <div className="flex items-center justify-between border-b border-[#B85D43]/20 pb-2.5">
              <span className="font-mono text-sm font-bold text-[#B85D43]">
                PDF
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B85D43]">
                EN · मराठी · हिंदी
              </span>
            </div>
            <h2 className="mt-3.5 text-base font-bold text-[#0F2942]">
              {COPY.card12Title[language]}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#0F2942]/75 sm:text-sm">
              {COPY.card12Desc[language]}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2942]/90"
          >
            <Download className="h-4 w-4" />
            {COPY.card12Btn[language]}
          </button>
        </article>
      </section>

      {/* Print-only Trilingual Charter for PDF Export */}
      <div className="print-only hidden">
        <div className="border-b-2 border-[#0F2942] pb-4">
          <h1 className="text-2xl font-bold text-[#0F2942]">
            {CLINIC_REGISTRATION.clinicName} — Section 13 Charter of
            Patients&apos; Rights
          </h1>
          <p className="mt-1 text-xs text-[#0F2942]/75">
            Reg: {CLINIC_REGISTRATION.registrationNumber} · Trilingual Edition
            (English / मराठी / हिंदी)
          </p>
        </div>

        <div className="mt-4 space-y-3">
          {PATIENTS_RIGHTS_CHARTER.map((right) => (
            <div
              key={right.number}
              className="print-break-avoid border border-[#E5E0D8] p-3 text-xs"
            >
              <div className="font-bold text-[#0F2942]">
                {right.number}. {right.title.en} | {right.title.mr} |{' '}
                {right.title.hi}
              </div>
              <p className="mt-1">{right.description.en}</p>
              <p className="mt-1 text-[#0F2942]/80">{right.description.mr}</p>
              <p className="mt-1 text-[#0F2942]/80">{right.description.hi}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
