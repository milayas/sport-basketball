import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COURT_POSITIONS, CourtPosition } from '../data/basketballData';

interface CourtPositionsExplorerProps {
  onSelectExamplePlayer: (playerId: string) => void;
}

export function CourtPositionsExplorer({
  onSelectExamplePlayer,
}: CourtPositionsExplorerProps) {
  const [selectedCode, setSelectedCode] = useState<CourtPosition['code']>('PG');

  const activePosition =
    COURT_POSITIONS.find((pos) => pos.code === selectedCode) ?? COURT_POSITIONS[0];

  return (
    <div className="mt-12 pt-10 border-t border-blue-100">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
            Interactive Court Guide
          </span>
          <h3
            className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-0.5"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Court Par 5 Players Ki Positions
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Har position par click karke dekhein ke court par us player ka kya role hota hai.
          </p>
        </div>

        {/* Position Switcher Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {COURT_POSITIONS.map((pos) => {
            const isSelected = pos.code === selectedCode;
            return (
              <button
                key={pos.code}
                type="button"
                onClick={() => setSelectedCode(pos.code)}
                aria-pressed={isSelected}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-mono font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#1D4ED8] text-[#FDE047]'
                    : 'bg-[#EFF6FF]/60 text-[#0B1F3A] border border-blue-200 hover:bg-[#FEF08A]'
                }`}
              >
                {pos.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Picture / Interactive Diagram on Top, Details Below */}
      <div className="rounded-xl border border-blue-100 bg-white overflow-hidden">
        {/* Top Interactive Half-Court SVG */}
        <div className="bg-[#EFF6FF]/50 border-b border-blue-100 p-4 sm:p-6 flex items-center justify-center">
          <svg
            viewBox="0 0 320 205"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="Interactive half-court basketball positions diagram"
          >
            {/* Court Perimeter */}
            <rect
              x="16"
              y="12"
              width="288"
              height="182"
              rx="4"
              fill="#FFFFFF"
              stroke="#93C5FD"
              strokeWidth="2"
            />
            {/* Half-Court Top Arc */}
            <path
              d="M124 12a36 36 0 0 0 72 0"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="2"
            />
            {/* 3-Point Arc */}
            <path
              d="M44 194V136a116 116 0 0 1 232 0v58"
              fill="#FEF08A"
              fillOpacity="0.4"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            {/* Paint / Key */}
            <rect
              x="118"
              y="108"
              width="84"
              height="86"
              fill="#DBEAFE"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            {/* Free Throw Circle */}
            <circle
              cx="160"
              cy="108"
              r="28"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {/* Backboard & Rim */}
            <line x1="138" y1="184" x2="182" y2="184" stroke="#0B1F3A" strokeWidth="3" />
            <circle
              cx="160"
              cy="176"
              r="6"
              fill="#FACC15"
              stroke="#0B1F3A"
              strokeWidth="1.5"
            />

            {/* Interactive Position Nodes */}
            {COURT_POSITIONS.map((pos) => {
              const isSelected = pos.code === selectedCode;
              return (
                <g
                  key={pos.code}
                  onClick={() => setSelectedCode(pos.code)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${pos.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCode(pos.code);
                    }
                  }}
                >
                  <circle
                    cx={pos.coords.x}
                    cy={pos.coords.y}
                    r={isSelected ? 18 : 15}
                    fill={isSelected ? '#1D4ED8' : '#FFFFFF'}
                    stroke={isSelected ? '#FACC15' : '#1D4ED8'}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <text
                    x={pos.coords.x}
                    y={pos.coords.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                    fill={isSelected ? '#FDE047' : '#0B1F3A'}
                  >
                    {pos.code}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Text Details */}
        <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-[#1D4ED8]">
                {activePosition.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePosition.roleTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{activePosition.courtZone}</span>
            </div>
            <h4
              className="text-2xl font-bold text-[#0B1F3A]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {activePosition.name}
            </h4>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {activePosition.description}
            </p>
          </div>

          <div className="bg-[#FEF08A]/65 border border-[#FACC15] rounded-lg p-4 space-y-3">
            <div className="text-xs font-mono font-semibold text-[#1D4ED8]">
              Core Skills
            </div>
            <ul className="space-y-1.5 text-sm text-[#0B1F3A]">
              {activePosition.keySkills.map((skill) => (
                <li key={skill}>• {skill}</li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#EAB308]/30">
              <button
                type="button"
                onClick={() => onSelectExamplePlayer(activePosition.examplePlayerId)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#1D4ED8] underline decoration-[#1D4ED8] decoration-2 underline-offset-4 cursor-pointer"
              >
                <span>Example: {activePosition.examplePlayerName}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
