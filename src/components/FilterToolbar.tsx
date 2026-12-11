import React from 'react';
import { Search, X } from 'lucide-react';
import { COUNTRY_FILTERS, CountryFilter } from '../data/basketballData';
import { CountryFlag } from './CountryFlag';

interface FilterToolbarProps {
  selectedCountry: CountryFilter;
  onSelectCountry: (country: CountryFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalMatches: number;
}

export function FilterToolbar({
  selectedCountry,
  onSelectCountry,
  searchQuery,
  onSearchChange,
  totalMatches,
}: FilterToolbarProps) {
  return (
    <section
      aria-label="Filter and search basketball directory"
      className="bg-[#EFF6FF]/60 border-b border-blue-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Country Filter Buttons: All, USA, China, Philippines, Canada */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {COUNTRY_FILTERS.map((country) => {
            const isActive = selectedCountry === country;
            return (
              <button
                key={country}
                type="button"
                onClick={() => onSelectCountry(country)}
                aria-pressed={isActive}
                className={`min-h-[40px] px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isActive
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'bg-white text-[#0B1F3A] border border-blue-200 hover:bg-[#FEF08A] hover:border-[#FACC15]'
                }`}
              >
                {country !== 'All' && (
                  <CountryFlag country={country} className="w-5 h-3.5" />
                )}
                <span>{country}</span>
              </button>
            );
          })}
        </div>

        {/* Search Bar + Unboxed Match Counter */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-80">
            <Search
              className="w-4 h-4 text-[#2563EB] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search players, teams, rules..."
              aria-label="Search players, teams, rules, or countries"
              className="w-full min-h-[42px] pl-10 pr-9 py-2 text-sm text-[#0B1F3A] bg-white border border-blue-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#FDE047]"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded text-slate-400 hover:text-[#1D4ED8] hover:bg-blue-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <span className="text-xs font-mono font-medium text-[#1D4ED8] whitespace-nowrap shrink-0 tabular-nums">
            {totalMatches} {totalMatches === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>
    </section>
  );
}
