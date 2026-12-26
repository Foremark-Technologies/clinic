import React from 'react';
import { Download, FileText } from 'lucide-react';
import { CLAUSE_11_RATES, CLINIC_REGISTRATION } from '../data/clinicData';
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
          {COPY.titleLine1[language]}
          <br />
          {COPY.titleLine2[language]}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#0F2942]/75">
          {COPY.subtitle[language]}
        </p>
      </div>

      {/* 3-Column Rate Table */}
      <div className="no-print mt-9 overflow-hidden rounded-xl border border-[#E5E0D8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E0D8] bg-[#FAF7F2] text-xs font-semibold uppercase tracking-wider text-[#0F2942]/70">
                <th className="px-6 py-4">{COPY.colCategory[language]}</th>
                <th className="px-6 py-4">{COPY.colService[language]}</th>
                <th className="px-6 py-4 text-right">
                  {COPY.colFee[language]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {CLAUSE_11_RATES.map((row) => (
                <tr key={row.code} className="hover:bg-[#FAF7F2]/60">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-[#0F2942]/75">
                    {row.category[language]}
                  </td>
                  <td className="px-6 py-4 font-semibold text-[#0F2942]">
                    {row.service[language]}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right font-bold text-[#0F2942]">
                    {row.feeInr}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notice Box */}
      <section className="no-print mt-7 flex flex-col justify-between gap-6 rounded-xl border border-[#E5E0D8] bg-white p-6 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D8] bg-[#FAF7F2] text-[#B85D43]">
            <FileText className="h-5 w-5 stroke-[1.75]" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0F2942]">
              {COPY.noticeTitle[language]}
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#0F2942]/75">
              {COPY.noticeBody[language]}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F2942]/90"
        >
          <Download className="h-4 w-4" />
          {COPY.downloadBtn[language]}
        </button>
      </section>

      {/* Print-only Trilingual Rate Card for PDF Export */}
      <div className="print-only hidden">
        <div className="border-b-2 border-[#0F2942] pb-4">
          <h1 className="text-2xl font-bold text-[#0F2942]">
            {CLINIC_REGISTRATION.clinicName} — Trilingual Rate Card (Clause 11(1))
          </h1>
          <p className="mt-1 text-xs text-[#0F2942]/75">
            Reg: {CLINIC_REGISTRATION.registrationNumber} ·{' '}
            {CLINIC_REGISTRATION.registry} · Valid until{' '}
            {CLINIC_REGISTRATION.validUntil}
          </p>
        </div>

        <table className="mt-5 w-full border-collapse border border-[#E5E0D8] text-left text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] font-bold">
              <th className="border border-[#E5E0D8] p-2">
                Category (EN / मराठी / हिंदी)
              </th>
              <th className="border border-[#E5E0D8] p-2">
                Service / Procedure / Investigation
              </th>
              <th className="border border-[#E5E0D8] p-2 text-right">
                Standard Rate (INR)
              </th>
            </tr>
          </thead>
          <tbody>
            {CLAUSE_11_RATES.map((row) => (
              <tr key={row.code} className="print-break-avoid">
                <td className="border border-[#E5E0D8] p-2">
                  <div>{row.category.en}</div>
                  <div className="text-[#0F2942]/75">{row.category.mr}</div>
                  <div className="text-[#0F2942]/75">{row.category.hi}</div>
                </td>
                <td className="border border-[#E5E0D8] p-2">
                  <div className="font-semibold">{row.service.en}</div>
                  <div className="text-[#0F2942]/80">{row.service.mr}</div>
                  <div className="text-[#0F2942]/80">{row.service.hi}</div>
                </td>
                <td className="border border-[#E5E0D8] p-2 text-right font-bold">
                  {row.feeInr}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-5 border border-[#E5E0D8] p-3 text-xs">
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
