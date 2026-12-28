import React from 'react';
import {
  Baby,
  HeartPulse,
  Microscope,
  Scan,
  ScanFace,
  ShieldCheck,
  Stethoscope,
  TestTube,
  type LucideIcon,
} from 'lucide-react';

interface IconBadgeProps {
  icon: LucideIcon;
  className?: string;
  size?: 'small' | 'compact' | 'medium';
}

export const IconBadge: React.FC<IconBadgeProps> = ({
  icon: Icon,
  className = '',
  size = 'medium',
}) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-sage)] text-[var(--color-accent)] ${
      size === 'small'
        ? 'h-8 w-8'
        : size === 'compact'
          ? 'h-9 w-9'
          : 'h-10 w-10'
    } ${className}`}
  >
    <Icon
      className={
        size === 'small' || size === 'compact'
          ? 'h-[18px] w-[18px]'
          : 'h-5 w-5'
      }
      strokeWidth={1.75}
      aria-hidden="true"
    />
  </span>
);

const DEPARTMENT_ICONS = {
  'general-opd': Stethoscope,
  cardiology: HeartPulse,
  pediatrics: Baby,
  dermatology: ScanFace,
  diagnostics: Microscope,
  preventive: ShieldCheck,
};

export const DepartmentIconBadge: React.FC<{
  departmentId: string;
  size?: 'small' | 'medium';
}> = ({ departmentId, size = 'medium' }) => {
  const Icon =
    DEPARTMENT_ICONS[departmentId as keyof typeof DEPARTMENT_ICONS] ||
    Stethoscope;

  return <IconBadge icon={Icon} size={size} />;
};

const RATE_CATEGORY_ICONS = {
  'Outpatient Consultation': Stethoscope,
  'Laboratory Diagnostics': TestTube,
  'Cardiac Diagnostics': HeartPulse,
  'Imaging & Radiology': Scan,
  'Preventative Care': ShieldCheck,
};

export const RateCategoryIconBadge: React.FC<{
  category: string;
}> = ({ category }) => {
  const Icon =
    RATE_CATEGORY_ICONS[category as keyof typeof RATE_CATEGORY_ICONS] ||
    Stethoscope;

  return <IconBadge icon={Icon} size="small" />;
};
