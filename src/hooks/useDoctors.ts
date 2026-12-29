import { useEffect, useState } from 'react';
import { DOCTORS } from '../data/clinicData';
import { managementOrigin } from '../staff';
import { Doctor } from '../types';

interface ApiDoctor {
  id: number;
  slug?: string;
  name: string;
  qualification: string;
  council_reg_no: string;
  specialty: string;
  timings: string;
  photo_url?: string;
  experience?: string;
  languages?: string;
  consultation_fee?: string;
  bio?: string;
  focus_areas?: string;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/^dr\.?\s+/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function splitList(raw: string | undefined, fallback: string[]): string[] {
  if (!raw) return fallback;
  const items = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return items.length > 0 ? items : fallback;
}

function resolvePhoto(raw: string | undefined): string {
  const s = raw?.trim() || '';
  if (!s) return '/images/doctor-default.svg';
  if (s.startsWith('/images/') && s !== '/images/doctor-default.svg') {
    return `${managementOrigin}${s}`;
  }
  return s;
}

function mapDoctor(row: ApiDoctor): Doctor {
  return {
    id: row.id,
    slug: row.slug?.trim() || slugify(row.name),
    name: row.name,
    qualification: row.qualification,
    specialty: row.specialty,
    mmcNumber: row.council_reg_no,
    photo: resolvePhoto(row.photo_url),
    experience: row.experience?.trim() || '',
    languages: splitList(row.languages, ['English']),
    schedule: row.timings,
    consultationFee: row.consultation_fee?.trim() || '₹500',
    bio: row.bio?.trim() || '',
    focusAreas: splitList(row.focus_areas, []),
  };
}

let cachedDoctors: Doctor[] | null = null;
let inflight: Promise<Doctor[]> | null = null;

async function fetchDoctors(): Promise<Doctor[]> {
  if (cachedDoctors) return cachedDoctors;
  if (!inflight) {
    inflight = fetch(`${managementOrigin}/api/public/doctors`, { signal: AbortSignal.timeout(12000) })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ doctors?: ApiDoctor[] }>;
      })
      .then((data) => {
        if (Array.isArray(data.doctors) && data.doctors.length > 0) {
          cachedDoctors = data.doctors.map(mapDoctor);
          return cachedDoctors;
        }
        return DOCTORS;
      })
      .catch(() => DOCTORS)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export function useDoctors(): { doctors: Doctor[]; loading: boolean } {
  const [doctors, setDoctors] = useState<Doctor[]>(cachedDoctors ?? DOCTORS);
  const [loading, setLoading] = useState<boolean>(cachedDoctors === null);

  useEffect(() => {
    let active = true;
    fetchDoctors().then((list) => {
      if (active) {
        setDoctors(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return { doctors, loading };
}
