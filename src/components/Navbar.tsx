import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LANGUAGE_LABELS, NAV_ITEMS } from '../data/clinicData';
import { Language, PageId } from '../types';
import { staffLogin } from '../staff';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
}

export const CarelyLogo: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => (
  <div className="flex items-center gap-2.5 select-none">
    <span
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border ${
        inverted
          ? 'border-white/20 bg-[var(--color-surface)]/10 text-[var(--color-decoration)]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-decoration)]'
      }`}
      aria-hidden="true"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M6.5 2H9.5V6.5H14V9.5H9.5V14H6.5V9.5H2V6.5H6.5V2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <span
      className={`text-lg font-bold ${
        inverted ? 'text-white' : 'text-[var(--color-primary)]'
      }`}
    >
      Carely
    </span>
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
  onOpenBooking,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer focus:outline-none"
          aria-label="Carely Home"
        >
          <CarelyLogo />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 xl:flex"         aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative cursor-pointer py-1 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[var(--color-primary)]'
                    : 'font-normal text-[var(--color-primary)]/70 hover:text-[var(--color-primary)]'
                }`}
              >
                <span className="relative inline-flex items-center">
                  {item.label[language]}
                  <span
                    className={`absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--color-accent)] transition-all duration-200 ${
                      isActive
                        ? 'scale-100 opacity-100'
                        : 'scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-60'
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 xl:flex">
          <div
            className="inline-flex items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5 text-xs"
            role="group"
            aria-label="Language toggle"
          >
            {LANGUAGE_LABELS.map((lang, idx) => {
              const active = language === lang.code;
              return (
                <React.Fragment key={lang.code}>
                  {idx > 0 && <span className="text-[var(--color-border)] select-none">|</span>}
                  <button
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                      active
                        ? 'bg-[var(--color-primary)] font-semibold text-white'
                        : 'text-[var(--color-primary)]/70 hover:text-[var(--color-primary)]'
                    }`}
                  >
                    {lang.label}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <a
            href={staffLogin}
            className="clinic-btn-secondary cursor-pointer whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-sm font-medium text-[var(--color-primary)]"
          >
            {language === 'en' ? 'Staff login' : language === 'mr' ? 'कर्मचारी लॉग इन' : 'स्टाफ लॉग इन'}
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="clinic-btn-primary cursor-pointer rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-primary)]/90"
          >
            {language === 'en'
              ? 'Book an Appointment →'
              : language === 'mr'
                ? 'अपॉइंटमेंट बुक करा →'
                : 'अपॉइंटमेंट बुक करें →'}
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-[var(--color-primary)] xl:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 xl:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-sm ${
                    isActive
                      ? 'border border-[var(--color-border)] bg-[var(--color-surface)] font-semibold text-[var(--color-primary)]'
                      : 'text-[var(--color-primary)]/75 hover:bg-[var(--color-surface)]/60'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-[var(--color-accent)]' : 'bg-transparent'
                    }`}
                  />
                  {item.label[language]}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
            <div className="inline-flex items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5 text-xs">
              {LANGUAGE_LABELS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`cursor-pointer rounded px-2.5 py-1 ${
                    language === lang.code
                      ? 'font-semibold text-[var(--color-accent)]'
                      : 'text-[var(--color-primary)]/70'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={staffLogin}
                className="cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-sm font-medium text-[var(--color-primary)]"
              >
                {language === 'en' ? 'Staff login' : language === 'mr' ? 'कर्मचारी लॉग इन' : 'स्टाफ लॉग इन'}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="cursor-pointer rounded-md bg-[var(--color-primary)] px-3.5 py-1.5 text-sm font-semibold text-white"
              >
                Book an Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
