import React, { useState } from 'react';
import { CountryFilter, RuleItem } from '../data/basketballData';
import { CountryFlag } from './CountryFlag';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  aspectClass?: string;
  objectPositionClass?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClass = 'aspect-[16/9]',
  objectPositionClass = 'object-center',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#EFF6FF] via-[#FEF9C3]/70 to-[#DBEAFE] border-b border-blue-100 flex flex-col items-center justify-center p-6 text-center`}
      >
        <svg
          className="w-10 h-10 text-[#1D4ED8] mb-2"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="2.5" />
          <path d="M5 24h38M24 5v38" stroke="currentColor" strokeWidth="2" />
          <path
            d="M11 10c5 4 8 9 8 14s-3 10-8 14M37 10c-5 4-8 9-8 14s3 10 8 14"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
        <span className="text-sm font-semibold text-[#0B1F3A]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-blue-50`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${objectPositionClass} ${className}`}
      />
    </div>
  );
}

interface PlayerVisualTopProps {
  name?: string;
  jerseyNumber: string;
  country: Exclude<CountryFilter, 'All'>;
  team: string;
  image?: string;
  imageAlt?: string;
}

export function PlayerVisualTop({
  name,
  jerseyNumber,
  country,
  team,
  image,
  imageAlt,
}: PlayerVisualTopProps) {
  if (image) {
    return (
      <div className="relative w-full">
        <ResilientImage
          src={image}
          alt={imageAlt || name || team}
          fallbackTitle={name || team}
          aspectClass="aspect-[4/3]"
          objectPositionClass="object-top"
        />
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#0F274A] relative overflow-hidden flex items-end justify-between p-5 select-none">
      {/* Bright court arc geometry */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 400 250"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="320" cy="125" r="95" stroke="#FACC15" strokeWidth="2.5" />
        <rect x="24" y="24" width="352" height="202" stroke="#93C5FD" strokeWidth="1.5" />
        <line x1="200" y1="24" x2="200" y2="226" stroke="#93C5FD" strokeWidth="1.5" />
        <circle cx="200" cy="125" r="36" stroke="#FACC15" strokeWidth="2" />
      </svg>

      {/* Flag & Team */}
      <div className="relative z-10 flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <CountryFlag country={country} className="w-6 h-4" />
          <span className="text-xs font-mono font-semibold tracking-wider text-[#FDE047]">
            {country}
          </span>
        </div>
        <span className="text-sm font-medium text-white truncate max-w-[190px]">
          {team}
        </span>
      </div>

      {/* Jersey Numeral Focal Mark */}
      <div className="relative z-10 flex items-baseline">
        <span className="font-mono text-xs text-[#FACC15] mr-1">#</span>
        <span
          className="font-bold text-5xl sm:text-6xl leading-none tracking-tight text-white tabular-nums"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {jerseyNumber}
        </span>
      </div>
    </div>
  );
}

interface TeamVisualTopProps {
  shortCode: string;
  country: Exclude<CountryFilter, 'All'>;
  league: string;
  championships: string;
}

export function TeamVisualTop({
  shortCode,
  country,
  league,
  championships,
}: TeamVisualTopProps) {
  return (
    <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE]/75 to-[#FEF08A]/85 border-b border-blue-100 relative overflow-hidden flex flex-col justify-between p-5 select-none">
      {/* Bright court key geometric pattern */}
      <svg
        className="absolute right-0 top-0 h-full w-48 text-[#1D4ED8]/15"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="140" cy="100" r="76" stroke="currentColor" strokeWidth="3" />
        <circle cx="140" cy="100" r="28" stroke="currentColor" strokeWidth="2" />
        <line x1="20" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="relative z-10 flex items-center gap-2 text-xs font-mono font-semibold text-[#1D4ED8]">
        <CountryFlag country={country} className="w-6 h-4" />
        <span>
          {league} · {country}
        </span>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-4">
        <span
          className="text-5xl font-bold tracking-tight text-[#0B1F3A] leading-none"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {shortCode}
        </span>
        <span className="text-xs font-mono font-semibold text-[#0B1F3A] underline decoration-[#FACC15] decoration-2 underline-offset-4">
          {championships}
        </span>
      </div>
    </div>
  );
}

interface RuleDiagramTopProps {
  diagramType: RuleItem['diagramType'];
  keyMetric: string;
}

export function RuleDiagramTop({ diagramType, keyMetric }: RuleDiagramTopProps) {
  return (
    <div className="aspect-[16/10] w-full bg-[#EFF6FF]/60 border-b border-blue-100 relative overflow-hidden flex items-center justify-center p-5">
      <span className="absolute top-3.5 left-4 text-xs font-mono font-semibold text-[#1D4ED8]">
        {keyMetric}
      </span>

      {diagramType === 'scoring-zones' && (
        <svg className="w-44 h-28 text-[#0B1F3A]" viewBox="0 0 200 120" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="180" height="100" stroke="#93C5FD" strokeWidth="2" fill="#FFFFFF" />
          <path d="M35 110V78a65 65 0 0 1 130 0v32" stroke="#1D4ED8" strokeWidth="2.5" fill="#FEF08A" fillOpacity="0.65" />
          <rect x="76" y="54" width="48" height="56" stroke="#1D4ED8" strokeWidth="2" fill="#FFFFFF" />
          <circle cx="100" cy="54" r="18" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="100" cy="94" r="5" fill="#FACC15" stroke="#0B1F3A" strokeWidth="1.5" />
          <text x="16" y="28" fill="#1D4ED8" fontSize="11" fontWeight="700">3 PT</text>
          <text x="89" y="80" fill="#0B1F3A" fontSize="11" fontWeight="700">2 PT</text>
        </svg>
      )}

      {diagramType === 'shot-clock' && (
        <svg className="w-36 h-28 text-[#0B1F3A]" viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <rect x="20" y="18" width="120" height="84" rx="8" fill="#1D4ED8" />
          <rect x="30" y="28" width="100" height="64" rx="4" fill="#0F274A" stroke="#FACC15" strokeWidth="2" />
          <text x="80" y="71" textAnchor="middle" fill="#FDE047" fontSize="34" fontWeight="700" fontFamily="monospace">
            24
          </text>
        </svg>
      )}

      {diagramType === 'traveling' && (
        <svg className="w-44 h-28 text-[#0B1F3A]" viewBox="0 0 200 120" fill="none" aria-hidden="true">
          <line x1="20" y1="88" x2="180" y2="88" stroke="#93C5FD" strokeWidth="2" />
          <circle cx="52" cy="46" r="14" fill="#FACC15" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M40 46h24M52 34v24" stroke="#0B1F3A" strokeWidth="1.5" />
          <path d="M74 68h28m0 0l-6-6m6 6l-6 6" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="112" y="54" width="24" height="26" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="124" y="71" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="700">1</text>
          <rect x="144" y="54" width="24" height="26" rx="4" fill="#FEF08A" stroke="#1D4ED8" strokeWidth="2" />
          <text x="156" y="71" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">2</text>
        </svg>
      )}

      {diagramType === 'fouls' && (
        <svg className="w-44 h-28 text-[#0B1F3A]" viewBox="0 0 200 120" fill="none" aria-hidden="true">
          <rect x="30" y="34" width="140" height="52" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((idx) => (
            <circle
              key={idx}
              cx={54 + idx * 23}
              cy="60"
              r="7.5"
              fill={idx < 4 ? '#1D4ED8' : '#FACC15'}
              stroke="#0B1F3A"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      )}

      {diagramType === 'overtime' && (
        <svg className="w-44 h-28 text-[#0B1F3A]" viewBox="0 0 200 120" fill="none" aria-hidden="true">
          <rect x="20" y="36" width="34" height="44" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="37" y="63" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">Q1</text>
          <rect x="60" y="36" width="34" height="44" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="77" y="63" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">Q2</text>
          <rect x="100" y="36" width="34" height="44" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="117" y="63" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">Q3</text>
          <rect x="140" y="36" width="40" height="44" rx="4" fill="#FACC15" stroke="#0B1F3A" strokeWidth="2" />
          <text x="160" y="63" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">+OT</text>
        </svg>
      )}
    </div>
  );
}
