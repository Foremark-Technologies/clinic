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
  slug: string;
  name: string;
  qualification: string;
  specialty: string;
  mmcNumber: string;
  photo: string;
}
