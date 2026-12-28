import React, { useState } from 'react';

interface DoctorPortraitProps {
  src: string;
  name: string;
  className?: string;
}

function getDoctorInitials(name: string): string {
  const parts = name
    .replace(/^Dr\.\s*/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'DR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const DoctorPortrait: React.FC<DoctorPortraitProps> = ({
  src,
  name,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-[#FAF7F2] text-[#0F2942] ${className}`}
        role="img"
        aria-label={name}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B85D43]/30 bg-white text-lg font-bold tracking-wide text-[#0F2942]">
          {getDoctorInitials(name)}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
