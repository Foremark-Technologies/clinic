export type PageId =
  | 'home'
  | 'services'
  | 'doctors'
  | 'rates'
  | 'rights'
  | 'about'
  | 'book';

export type Language = 'en' | 'mr' | 'hi';

export interface TrilingualText {
  en: string;
  mr: string;
  hi: string;
}

export interface RateItem {
  code: string;
  category: TrilingualText;
  service: TrilingualText;
  feeInr: string;
  notes: TrilingualText;
}

export interface PatientRight {
  number: string;
  title: TrilingualText;
  description: TrilingualText;
}

export interface Doctor {
  id?: number;
  slug: string;
  name: string;
  qualification: string;
  specialty: string;
  mmcNumber: string;
  photo: string;
  experience: string;
  languages: string[];
  schedule: string;
  consultationFee: string;
  bio: string;
  focusAreas: string[];
}

export interface ClinicDepartment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fee: string;
  duration: string;
  highlights: string[];
}

export interface ClinicTestimonial {
  id: string;
  patientName: string;
  visitType: string;
  quote: string;
  rating: number;
  date: string;
}

export interface ClinicFaq {
  question: string;
  answer: string;
}
