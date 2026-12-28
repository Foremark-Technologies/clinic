import { useEffect, useState } from 'react';
import { CLAUSE_11_RATES } from '../data/clinicData';
import { managementOrigin } from '../staff';
import { RateItem, TrilingualText } from '../types';

interface ApiRate {
  id: number;
  category: string;
  name_en: string;
  name_mr: string;
  name_hi: string;
  rate_inr: number | string;
  notes_en?: string;
  notes_mr?: string;
  notes_hi?: string;
}

const CATEGORY_LABELS: Record<string, TrilingualText> = {
  Consultation: {
    en: 'Outpatient Consultation',
    mr: 'बाह्यरुग्ण तपासणी',
    hi: 'बाह्यरोगी परामर्श',
  },
  'Diagnostics / Lab': {
    en: 'Diagnostics & Pathology',
    mr: 'निदान आणि पॅथॉलॉजी',
    hi: 'निदान और पैथोलॉजी',
  },
  Procedures: {
    en: 'Minor Procedures',
    mr: 'किरकोळ प्रक्रिया',
    hi: 'छोटी प्रक्रियाएँ',
  },
  'Day-Care / Bed': {
    en: 'Day-Care & Observation',
    mr: 'डे-केअर आणि निरीक्षण',
    hi: 'डे-केयर और अवलोकन',
  },
};

function mapRate(row: ApiRate): RateItem {
  const category = CATEGORY_LABELS[row.category] ?? {
    en: row.category,
    mr: row.category,
    hi: row.category,
  };
  const feeInr =
    '₹' +
    Number(row.rate_inr).toLocaleString('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });

  return {
    code: `SRV-${row.id}`,
    category,
    service: {
      en: row.name_en,
      mr: row.name_mr || row.name_en,
      hi: row.name_hi || row.name_en,
    },
    feeInr,
    notes: {
      en: row.notes_en || '',
      mr: row.notes_mr || '',
      hi: row.notes_hi || '',
    },
  };
}

let cachedRates: RateItem[] | null = null;
let inflight: Promise<RateItem[]> | null = null;

async function fetchRates(): Promise<RateItem[]> {
  if (cachedRates) return cachedRates;
  if (!inflight) {
    inflight = fetch(`${managementOrigin}/api/public/rates`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ rates?: ApiRate[] }>;
      })
      .then((data) => {
        if (Array.isArray(data.rates) && data.rates.length > 0) {
          cachedRates = data.rates.map(mapRate);
          return cachedRates;
        }
        return CLAUSE_11_RATES;
      })
      .catch(() => CLAUSE_11_RATES)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export function useRates(): { rates: RateItem[]; loading: boolean } {
  const [rates, setRates] = useState<RateItem[]>(cachedRates ?? CLAUSE_11_RATES);
  const [loading, setLoading] = useState<boolean>(cachedRates === null);

  useEffect(() => {
    let active = true;
    fetchRates().then((list) => {
      if (active) {
        setRates(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return { rates, loading };
}
