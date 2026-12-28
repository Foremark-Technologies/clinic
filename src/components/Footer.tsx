import React from 'react';
import { CarelyLogo } from './Navbar';
import { Language, PageId } from '../types';

interface FooterProps {
  onPatientLogin: () => void;
  onNavigate: (page: PageId) => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, language, onPatientLogin }) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-[var(--color-primary)] bg-[var(--color-primary)] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-5 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Brand + Trilingual Support Note */}
          <div className="md:col-span-5">
            <CarelyLogo inverted />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/75">
              {language === 'en'
                ? 'Compassionate, transparent outpatient care. Registration MH/NGP/2024/08412 · Maharashtra Clinical Establishments Registry.'
                : language === 'mr'
                  ? 'संवेदनशील व पारदर्शक बाह्यरुग्ण सेवा. नोंदणी MH/NGP/2024/08412 · महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स रजिस्ट्री.'
                  : 'संवेदनशील और पारदर्शी बाह्यरोगी देखभाल। पंजीकरण MH/NGP/2024/08412 · महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट रजिस्ट्री।'}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded border border-white/15 bg-[var(--color-surface)]/5 px-2.5 py-1 text-xs font-medium text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              Trilingual Support: English · मराठी · हिंदी
            </p>
          </div>

          {/* 3 Short Link Columns */}
          <div className="grid grid-cols-3 gap-6 md:col-span-7">
            <div>
              <h3 className="type-label text-white/60">
                Services
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => go('services')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Primary Care
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('services')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Diagnostics
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('doctors')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Our Doctors
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="type-label text-white/60">
                Patients
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => go('rates')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Rates &amp; Charges
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('rights')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Patients&apos; Rights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('rates')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Consent Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onPatientLogin} className="cursor-pointer hover:text-[var(--color-accent)]">
                    Patient login
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="type-label text-white/60">
                Company
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => go('about')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    About Carely
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('doctors')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Clinic Registry
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('home')}
                    className="cursor-pointer hover:text-[var(--color-accent)]"
                  >
                    Contact &amp; Hours
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-4 text-xs text-white/75 sm:flex-row sm:items-center">
          <span>Trilingual Support: English | मराठी | हिंदी • © 2026 Carely Health Clinic.</span>
          <span className="text-white/60">
            24, Civil Lines, Nagpur · Mon–Sun 08:30 – 20:30 · +91 712 254 8900
          </span>
        </div>
      </div>
    </footer>
  );
};
