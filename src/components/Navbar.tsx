import React from 'react';

interface NavbarProps {
  onNavigateRules: () => void;
  onNavigateOverview: () => void;
}

export function Navbar({ onNavigateRules, onNavigateOverview }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-blue-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={() => onNavigateOverview()}
          className="text-2xl font-bold tracking-tight text-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Courtline
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#overview"
            onClick={() => onNavigateOverview()}
            className="hover:text-[#1D4ED8] hover:underline underline-offset-4 decoration-[#FACC15] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Overview
          </a>
          <a
            href="#players"
            className="hover:text-[#1D4ED8] hover:underline underline-offset-4 decoration-[#FACC15] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Players
          </a>
          <a
            href="#teams"
            className="hover:text-[#1D4ED8] hover:underline underline-offset-4 decoration-[#FACC15] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Teams
          </a>
          <a
            href="#rules"
            className="hover:text-[#1D4ED8] hover:underline underline-offset-4 decoration-[#FACC15] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Rules
          </a>
          <a
            href="#countries"
            className="hover:text-[#1D4ED8] hover:underline underline-offset-4 decoration-[#FACC15] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Countries
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNavigateRules}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1F3A] bg-[#FACC15] hover:bg-[#FDE047] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Official Rules
          </button>
        </div>
      </div>
    </header>
  );
}
