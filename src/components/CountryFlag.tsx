import React from 'react';
import { CountryFilter } from '../data/basketballData';

interface CountryFlagProps {
  country: Exclude<CountryFilter, 'All'>;
  className?: string;
}

export function CountryFlag({ country, className = 'w-6 h-4' }: CountryFlagProps) {
  if (country === 'USA') {
    return (
      <svg
        viewBox="0 0 36 24"
        className={`${className} rounded-[2px] border border-slate-200 shrink-0`}
        role="img"
        aria-label="USA Flag"
      >
        <rect width="36" height="24" fill="#FFFFFF" />
        <rect y="0" width="36" height="2.4" fill="#DC2626" />
        <rect y="4.8" width="36" height="2.4" fill="#DC2626" />
        <rect y="9.6" width="36" height="2.4" fill="#DC2626" />
        <rect y="14.4" width="36" height="2.4" fill="#DC2626" />
        <rect y="19.2" width="36" height="2.4" fill="#DC2626" />
        <rect y="22.4" width="36" height="1.6" fill="#DC2626" />
        <rect width="16" height="12" fill="#1D4ED8" />
        <circle cx="3.5" cy="3" r="0.9" fill="#FFFFFF" />
        <circle cx="8" cy="3" r="0.9" fill="#FFFFFF" />
        <circle cx="12.5" cy="3" r="0.9" fill="#FFFFFF" />
        <circle cx="5.7" cy="6" r="0.9" fill="#FFFFFF" />
        <circle cx="10.3" cy="6" r="0.9" fill="#FFFFFF" />
        <circle cx="3.5" cy="9" r="0.9" fill="#FFFFFF" />
        <circle cx="8" cy="9" r="0.9" fill="#FFFFFF" />
        <circle cx="12.5" cy="9" r="0.9" fill="#FFFFFF" />
      </svg>
    );
  }

  if (country === 'China') {
    return (
      <svg
        viewBox="0 0 36 24"
        className={`${className} rounded-[2px] border border-slate-200 shrink-0`}
        role="img"
        aria-label="China Flag"
      >
        <rect width="36" height="24" fill="#DE2910" />
        <polygon
          points="7,3.2 8.1,6.5 11.5,6.5 8.8,8.5 9.8,11.8 7,9.8 4.2,11.8 5.2,8.5 2.5,6.5 5.9,6.5"
          fill="#FACC15"
        />
        <circle cx="13.5" cy="3.5" r="1" fill="#FACC15" />
        <circle cx="15.5" cy="6" r="1" fill="#FACC15" />
        <circle cx="15.5" cy="9.2" r="1" fill="#FACC15" />
        <circle cx="13.5" cy="11.6" r="1" fill="#FACC15" />
      </svg>
    );
  }

  if (country === 'Philippines') {
    return (
      <svg
        viewBox="0 0 36 24"
        className={`${className} rounded-[2px] border border-slate-200 shrink-0`}
        role="img"
        aria-label="Philippines Flag"
      >
        <rect width="36" height="12" fill="#1D4ED8" />
        <rect y="12" width="36" height="12" fill="#DC2626" />
        <polygon points="0,0 17,12 0,24" fill="#FFFFFF" />
        <circle cx="6.2" cy="12" r="2.7" fill="#FACC15" />
        <circle cx="2.2" cy="4.2" r="1" fill="#FACC15" />
        <circle cx="2.2" cy="19.8" r="1" fill="#FACC15" />
        <circle cx="12.8" cy="12" r="1" fill="#FACC15" />
      </svg>
    );
  }

  // Canada
  return (
    <svg
      viewBox="0 0 36 24"
      className={`${className} rounded-[2px] border border-slate-200 shrink-0`}
      role="img"
      aria-label="Canada Flag"
    >
      <rect width="36" height="24" fill="#FFFFFF" />
      <rect width="9" height="24" fill="#DC2626" />
      <rect x="27" width="9" height="24" fill="#DC2626" />
      <path
        d="M18 4.2l1.3 3.2 2.9-.7-1.1 3.1 2.7 1.3-1.4 1.9 1.1 1.5-3.4.3-.4 2.8h-1.4l-.4-2.8-3.4-.3 1.1-1.5-1.4-1.9 2.7-1.3-1.1-3.1 2.9.7L18 4.2z"
        fill="#DC2626"
      />
    </svg>
  );
}
