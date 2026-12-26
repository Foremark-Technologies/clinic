import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LANGUAGE_LABELS, NAV_ITEMS } from '../data/clinicData';
import { Language, PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
  onOpenLogin: () => void;
}

export const CarelyLogo: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => (
  <div className="flex items-center gap-2.5 select-none">
    <span
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border ${
        inverted
          ? 'border-white/20 bg-white/10 text-[#E07A5F]'
          : 'border-[#E5E0D8] bg-white text-[#B85D43]'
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
      className={`text-lg font-bold tracking-tight ${
        inverted ? 'text-white' : 'text-[#0F2942]'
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
  onOpenLogin,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E5E0D8] bg-[#FAF7F2]/95 backdrop-blur-sm">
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
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`group relative cursor-pointer py-1 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[#0F2942]'
                    : 'font-normal text-[#0F2942]/70 hover:text-[#0F2942]'
                }`}
              >
                <span className="relative inline-flex items-center">
                  {item.label[language]}
                  <span
                    className={`absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#B85D43] transition-all duration-200 ${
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
            className="inline-flex items-center rounded-md border border-[#E5E0D8] bg-white p-0.5 text-xs"
            role="group"
            aria-label="Language toggle"
          >
            {LANGUAGE_LABELS.map((lang, idx) => {
              const active = language === lang.code;
              return (
                <React.Fragment key={lang.code}>
                  {idx > 0 && <span className="text-[#E5E0D8] select-none">|</span>}
                  <button
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                      active
                        ? 'bg-[#0F2942] font-semibold text-white'
                        : 'text-[#0F2942]/70 hover:text-[#0F2942]'
                    }`}
                  >
                    {lang.label}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenLogin}
            className="clinic-btn-secondary cursor-pointer rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2 text-sm font-medium text-[#0F2942]"
          >
            {language === 'en' ? 'Log in' : language === 'mr' ? 'लॉग इन' : 'लॉग इन'}
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="clinic-btn-primary cursor-pointer rounded-md bg-[#0F2942] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F2942]/90"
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
          className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#E5E0D8] bg-white p-2 text-[#0F2942] xl:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E0D8] bg-[#FAF7F2] px-4 py-4 xl:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-sm ${
                    isActive
                      ? 'border border-[#E5E0D8] bg-white font-semibold text-[#0F2942]'
                      : 'text-[#0F2942]/75 hover:bg-white/60'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-[#B85D43]' : 'bg-transparent'
                    }`}
                  />
                  {item.label[language]}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D8] pt-4">
            <div className="inline-flex items-center rounded-md border border-[#E5E0D8] bg-white p-0.5 text-xs">
              {LANGUAGE_LABELS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`cursor-pointer rounded px-2.5 py-1 ${
                    language === lang.code
                      ? 'font-semibold text-[#B85D43]'
                      : 'text-[#0F2942]/70'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="cursor-pointer rounded-md border border-[#E5E0D8] bg-white px-3 py-1.5 text-sm font-medium text-[#0F2942]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="cursor-pointer rounded-md bg-[#0F2942] px-3.5 py-1.5 text-sm font-semibold text-white"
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
