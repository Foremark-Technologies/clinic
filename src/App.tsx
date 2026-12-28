import { useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { CertificateModal, LoginModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { BookPage } from './pages/BookPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { HomePage } from './pages/HomePage';
import { RatesPage } from './pages/RatesPage';
import { RightsPage } from './pages/RightsPage';
import { ServicesPage } from './pages/ServicesPage';
import { Language, PageId } from './types';

function parseRoute(): { page: PageId; doctorSlug?: string } {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);
  const doctorSlug = params.get('doctor') || undefined;

  switch (path) {
    case '/services':
      return { page: 'services' };
    case '/doctors':
      return { page: 'doctors' };
    case '/rates':
      return { page: 'rates' };
    case '/patients-rights':
      return { page: 'rights' };
    case '/about':
      return { page: 'about' };
    case '/book':
      return { page: 'book', doctorSlug };
    case '/':
    default:
      return { page: 'home' };
  }
}

function pageToPath(page: PageId, doctorSlug?: string): string {
  switch (page) {
    case 'services':
      return '/services';
    case 'doctors':
      return '/doctors';
    case 'rates':
      return '/rates';
    case 'rights':
      return '/patients-rights';
    case 'about':
      return '/about';
    case 'book':
      return doctorSlug ? `/book?doctor=${encodeURIComponent(doctorSlug)}` : '/book';
    case 'home':
    default:
      return '/';
  }
}

export function App() {
  const initial = parseRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initial.page);
  const [bookingDoctorSlug, setBookingDoctorSlug] = useState<string | undefined>(
    initial.doctorSlug
  );
  const [language, setLanguage] = useState<Language>('en');
  const [loginOpen, setLoginOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseRoute();
      setCurrentPage(next.page);
      setBookingDoctorSlug(next.doctorSlug);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: PageId, doctorSlug?: string) => {
    setCurrentPage(page);
    setBookingDoctorSlug(doctorSlug);
    const nextUrl = pageToPath(page, doctorSlug);
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)] text-[var(--color-primary)]">
      <CustomCursor />
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        language={language}
        onLanguageChange={setLanguage}
        onOpenBooking={() => handleNavigate('book')}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'doctors' && (
          <DoctorsPage
            onOpenCertificate={() => setCertificateOpen(true)}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'rates' && (
          <RatesPage language={language} onLanguageChange={setLanguage} />
        )}
        {currentPage === 'rights' && (
          <RightsPage language={language} onLanguageChange={setLanguage} />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={(page) => handleNavigate(page)} />
        )}
        {currentPage === 'book' && (
          <BookPage
            initialDoctorSlug={bookingDoctorSlug}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        onPatientLogin={() => setLoginOpen(true)}
        onNavigate={(page) => handleNavigate(page)}
        language={language}
      />

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <CertificateModal
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
      />
    </div>
  );
}

export default App;
