import React from 'react';
import { Download, FileText } from 'lucide-react';
import { IconBadge, RateCategoryIconBadge } from '../components/CareIcon';
import { CLINIC_REGISTRATION } from '../data/clinicData';
import { useRates } from '../hooks/useRates';
import { Language } from '../types';

interface RatesPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const COPY = {
  eyebrow: {
    en: 'CLAUSE 11(1) MANDATORY RATE LIST',
    mr: 'कलम ११(१) अनिवार्य दरपत्रक',
    hi: 'क्लॉज 11(1) अनिवार्य दर सूची',
  },
  titleLine1: {
    en: 'Standard Rates',
    mr: 'प्रमाणित दर',
    hi: 'मानक दरें',
  },
  titleLine2: {
    en: '& Charges.',
    mr: 'आणि शुल्क.',
    hi: 'और शुल्क।',
  },
  subtitle: {
    en: 'Official public disclosure of standard consultation fees, laboratory investigations, and medical procedures at Carely clinics.',
    mr: 'केअरली क्लिनिकमधील प्रमाणित तपासणी शुल्क, प्रयोगशाळा चाचण्या आणि वैद्यकीय प्रक्रियांचे अधिकृत जाहीर दरपत्रक.',
    hi: 'केयरली क्लिनिक में मानक परामर्श शुल्क, प्रयोगशाला जांच और चिकित्सा प्रक्रियाओं का आधिकारिक सार्वजनिक प्रकटीकरण।',
  },
  downloadBtn: {
    en: 'Download Trilingual Rate Card (PDF)',
    mr: 'त्रिभाषिक दरपत्रक डाउनलोड करा (PDF)',
    hi: 'त्रिभाषी दर कार्ड डाउनलोड करें (PDF)',
  },
  noticeTitle: {
    en: 'Billing Transparency & Written Consent Notice',
    mr: 'बिलिंग पारदर्शकता आणि लेखी संमती सूचना',
    hi: 'बिलिंग पारदर्शिता और लिखित सहमति सूचना',
  },
  noticeBody: {
    en: 'Carely clinics charge strictly as per the displayed rate list, issue itemised bills, and obtain written consent with a cost estimate before any additional charges (except in medical emergencies).',
    mr: 'केअरली क्लिनिक प्रदर्शित दरपत्रकानुसारच शुल्क आकारते, तपशीलवार बिल देते आणि कोणत्याही अतिरिक्त शुल्कापूर्वी खर्चाच्या अंदाजासह लेखी संमती घेते (वैद्यकीय आपत्कालीन परिस्थिती वगळता).',
    hi: 'केयरली क्लिनिक प्रदर्शित दर सूची के अनुसार ही शुल्क लेते हैं, विस्तृत बिल जारी करते हैं, और किसी भी अतिरिक्त शुल्क से पहले लागत अनुमान के साथ लिखित सहमति प्राप्त करते हैं (चिकित्सा आपात स्थिति को छोड़कर)।',
  },
  colCategory: { en: 'Category', mr: 'प्रकार', hi: 'श्रेणी' },
  colService: {
    en: 'Service / Procedure / Investigation',
    mr: 'सेवा / प्रक्रिया / तपासणी',
    hi: 'सेवा / प्रक्रिया / जांच',
  },
  colFee: {
    en: 'Standard Rate (INR)',
    mr: 'प्रमाणित दर (INR)',
    hi: 'मानक दर (INR)',
  },
};

export const RatesPage: React.FC<RatesPageProps> = ({ language }) => {
  const { rates } = useRates();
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
          {COPY.titleLine1[language]}
          <br />
          {COPY.titleLine2[language]}
        </h1>
        <p className="type-body mt-4 text-[var(--color-primary)]/75">
          {COPY.subtitle[language]}
        </p>
      </div>

      {/* 3-Column Rate Table */}
      <div className="no-print mt-9 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-background)] text-xs font-semibold uppercase text-[var(--color-primary)]/70">
                <th className="px-6 py-4">{COPY.colCategory[language]}</th>
                <th className="px-6 py-4">{COPY.colService[language]}</th>
                <th className="px-6 py-4 text-right">
                  {COPY.colFee[language]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {rates.map((row) => (
                <tr key={row.code} className="hover:bg-[var(--color-background)]/60">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--color-primary)]/75">
                    <span className="inline-flex items-center gap-3">
                      <RateCategoryIconBadge category={row.category.en} />
                      <span>{row.category[language]}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-[var(--color-primary)]">
                    {row.service[language]}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right font-bold text-[var(--color-primary)]">
                    {row.feeInr}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notice Box */}
      <section className="no-print mt-7 flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-sage)]/55 bg-[var(--color-sage)] p-6 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4">
          <IconBadge icon={FileText} />
          <div>
            <h2 className="type-card-title text-[var(--color-primary)]">
              {COPY.noticeTitle[language]}
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--color-primary)]/75">
              {COPY.noticeBody[language]}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]/90"
        >
          <Download className="h-4 w-4" />
          {COPY.downloadBtn[language]}
        </button>
      </section>

      {/* Print-only Trilingual Rate Card for PDF Export */}
      <div className="print-only hidden">
        <div className="border-b-2 border-[var(--color-primary)] pb-4">
          <h1 className="type-page-title text-[var(--color-primary)]">
            {CLINIC_REGISTRATION.clinicName} — Trilingual Rate Card (Clause 11(1))
          </h1>
          <p className="mt-1 text-xs text-[var(--color-primary)]/75">
            Reg: {CLINIC_REGISTRATION.registrationNumber} ·{' '}
            {CLINIC_REGISTRATION.registry} · Valid until{' '}
            {CLINIC_REGISTRATION.validUntil}
          </p>
        </div>

        <table className="mt-5 w-full border-collapse border border-[var(--color-border)] text-left text-xs">
          <thead>
            <tr className="bg-[var(--color-background)] font-bold">
              <th className="border border-[var(--color-border)] p-2">
                Category (EN / मराठी / हिंदी)
              </th>
              <th className="border border-[var(--color-border)] p-2">
                Service / Procedure / Investigation
              </th>
              <th className="border border-[var(--color-border)] p-2 text-right">
                Standard Rate (INR)
              </th>
            </tr>
          </thead>
          <tbody>
            {rates.map((row) => (
              <tr key={row.code} className="print-break-avoid">
                <td className="border border-[var(--color-border)] p-2">
                  <div>{row.category.en}</div>
                  <div className="text-[var(--color-primary)]/75">{row.category.mr}</div>
                  <div className="text-[var(--color-primary)]/75">{row.category.hi}</div>
                </td>
                <td className="border border-[var(--color-border)] p-2">
                  <div className="font-semibold">{row.service.en}</div>
                  <div className="text-[var(--color-primary)]/80">{row.service.mr}</div>
                  <div className="text-[var(--color-primary)]/80">{row.service.hi}</div>
                </td>
                <td className="border border-[var(--color-border)] p-2 text-right font-bold">
                  {row.feeInr}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-5 border border-[var(--color-border)] p-3 text-xs">
          <p className="font-bold">
            Billing Transparency &amp; Written Consent Notice:
          </p>
          <p className="mt-1">{COPY.noticeBody.en}</p>
          <p className="mt-1">{COPY.noticeBody.mr}</p>
          <p className="mt-1">{COPY.noticeBody.hi}</p>
        </div>
      </div>
    </div>
  );
};
