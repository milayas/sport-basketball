import React, { useEffect } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CountryFilter,
  CountryProfile,
  Player,
  RuleItem,
  Team,
} from '../data/basketballData';
import {
  PlayerVisualTop,
  ResilientImage,
  RuleDiagramTop,
  TeamVisualTop,
} from './VisualHeaders';
import { CountryFlag } from './CountryFlag';

export type DrawerEntity =
  | { type: 'player'; data: Player }
  | { type: 'team'; data: Team }
  | { type: 'rule'; data: RuleItem }
  | { type: 'country'; data: CountryProfile };

interface DetailDrawerProps {
  activeItem: DrawerEntity | null;
  onClose: () => void;
  onFilterByCountry: (country: CountryFilter) => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  positionLabel?: string;
}

export function DetailDrawer({
  activeItem,
  onClose,
  onFilterByCountry,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  positionLabel,
}: DetailDrawerProps) {
  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasPrev && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && hasNext && onNext) {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, onClose, hasPrev, hasNext, onPrev, onNext]);

  if (!activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Detailed basketball profile and stats"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B1F3A]/35 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto border-l border-blue-100 shadow-2xl flex flex-col">
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-blue-100 px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1D4ED8] truncate">
              {activeItem.type === 'player' && 'Player Career Stats'}
              {activeItem.type === 'team' && 'Franchise Record'}
              {activeItem.type === 'rule' && 'Official Rule Breakdown'}
              {activeItem.type === 'country' && 'National Basketball Profile'}
            </span>
            {positionLabel && (
              <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                {positionLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label="Previous item"
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border border-blue-200 text-[#0B1F3A] hover:bg-[#FEF08A] disabled:opacity-35 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              aria-label="Next item"
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border border-blue-200 text-[#0B1F3A] hover:bg-[#FEF08A] disabled:opacity-35 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail drawer"
              className="min-w-[38px] min-h-[38px] ml-1 flex items-center justify-center rounded-lg border border-blue-200 text-[#0B1F3A] hover:bg-[#FEF08A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1">
          {activeItem.type === 'player' && (
            <div>
              <PlayerVisualTop
                name={activeItem.data.name}
                jerseyNumber={activeItem.data.jerseyNumber}
                country={activeItem.data.country}
                team={activeItem.data.team}
                image={activeItem.data.image}
                imageAlt={activeItem.data.imageAlt}
              />
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-2">
                    <CountryFlag country={activeItem.data.country} className="w-5 h-3.5" />
                    <span className="font-semibold text-[#0B1F3A]">
                      {activeItem.data.country}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.data.position}</span>
                    <span aria-hidden="true">·</span>
                    <span>#{activeItem.data.jerseyNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.data.era}</span>
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeItem.data.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#1D4ED8] mt-1">
                    {activeItem.data.tagline}
                  </p>
                </div>

                {/* Tabular Stat Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {activeItem.data.stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`p-3.5 rounded-lg border ${
                        index === 0
                          ? 'bg-[#FEF08A]/70 border-[#FACC15]'
                          : 'bg-[#EFF6FF]/60 border-blue-100'
                      }`}
                    >
                      <div className="text-xs text-slate-600">{stat.label}</div>
                      <div className="text-xl font-semibold font-mono text-[#0B1F3A] mt-1 tabular-nums">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bilingual Narrative */}
                <div className="space-y-2 pt-2 border-t border-blue-100">
                  <h3 className="text-base font-semibold text-[#0B1F3A]">
                    Career Overview
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    {activeItem.data.bioDetails}
                  </p>
                </div>

                {/* Achievements */}
                <div className="space-y-3 pt-2 border-t border-blue-100">
                  <h3 className="text-base font-semibold text-[#0B1F3A]">
                    Major Milestones
                  </h3>
                  <ul className="space-y-2">
                    {activeItem.data.achievements.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span className="font-mono text-xs font-semibold text-[#1D4ED8] pt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onFilterByCountry(activeItem.data.country);
                      onClose();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#FACC15] hover:bg-[#FDE047] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Explore {activeItem.data.country} Basketball</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeItem.type === 'team' && (
            <div>
              <TeamVisualTop
                shortCode={activeItem.data.shortCode}
                country={activeItem.data.country}
                league={activeItem.data.league}
                championships={activeItem.data.championships}
              />
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-2">
                    <CountryFlag country={activeItem.data.country} className="w-5 h-3.5" />
                    <span className="font-semibold text-[#0B1F3A]">
                      {activeItem.data.country}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.data.league}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.data.city}</span>
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeItem.data.name}
                  </h2>
                </div>

                {/* Team Stat Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {activeItem.data.stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`p-3.5 rounded-lg border ${
                        index === 0
                          ? 'bg-[#FEF08A]/70 border-[#FACC15]'
                          : 'bg-[#EFF6FF]/60 border-blue-100'
                      }`}
                    >
                      <div className="text-xs text-slate-600">{stat.label}</div>
                      <div className="text-lg font-semibold font-mono text-[#0B1F3A] mt-1 tabular-nums">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-2 border-t border-blue-100">
                  <h3 className="text-base font-semibold text-[#0B1F3A]">
                    Team Legacy &amp; Style
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    {activeItem.data.historyDetails}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-blue-100">
                  <h3 className="text-base font-semibold text-[#0B1F3A]">
                    Iconic Franchise Players
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeItem.data.keyPlayers.map((player) => (
                      <div
                        key={player}
                        className="px-3.5 py-2.5 text-sm font-medium text-[#0B1F3A] bg-[#EFF6FF]/60 border border-blue-100 rounded-lg"
                      >
                        {player}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onFilterByCountry(activeItem.data.country);
                      onClose();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#FACC15] hover:bg-[#FDE047] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Filter All {activeItem.data.country} Content</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeItem.type === 'rule' && (
            <div>
              <RuleDiagramTop
                diagramType={activeItem.data.diagramType}
                keyMetric={activeItem.data.keyMetric}
              />
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                    <span>Rule {activeItem.data.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.data.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-[#1D4ED8]">
                      {activeItem.data.keyMetric}
                    </span>
                  </div>
                  <h2
                    className="text-3xl font-bold text-[#0B1F3A] tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeItem.data.title}
                  </h2>
                </div>

                <div className="p-4 rounded-lg bg-[#FEF08A]/70 border border-[#FACC15]">
                  <p className="text-sm font-medium text-[#0B1F3A] leading-relaxed">
                    {activeItem.data.summary}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-blue-100">
                  <h3 className="text-base font-semibold text-[#0B1F3A]">
                    Detailed Explanation (Roman Urdu &amp; English)
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    {activeItem.data.fullExplanation}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-blue-100">
                  <h3 className="text-base font-semibold text-[#0B1F3A]">
                    Key Takeaways on Court
                  </h3>
                  <ul className="space-y-2">
                    {activeItem.data.quickChecklist.map((point, idx) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span className="font-mono text-xs font-semibold text-[#1D4ED8] pt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeItem.type === 'country' && (
            <div>
              <ResilientImage
                src={activeItem.data.image}
                alt={activeItem.data.imageAlt}
                fallbackTitle={activeItem.data.name}
                aspectClass="aspect-[4/3]"
              />
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-2">
                    <CountryFlag country={activeItem.data.name} className="w-5 h-3.5" />
                    <span>{activeItem.data.governingBody}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.data.leagueName}</span>
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeItem.data.name} Basketball
                  </h2>
                  <p className="text-sm font-semibold text-[#1D4ED8] mt-1">
                    {activeItem.data.headline}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {activeItem.data.stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`p-3.5 rounded-lg border ${
                        index === 0
                          ? 'bg-[#FEF08A]/70 border-[#FACC15]'
                          : 'bg-[#EFF6FF]/60 border-blue-100'
                      }`}
                    >
                      <div className="text-xs text-slate-600">{stat.label}</div>
                      <div className="text-lg font-semibold font-mono text-[#0B1F3A] mt-1 tabular-nums">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-2 border-t border-blue-100">
                  <h3 className="text-base font-semibold text-[#0B1F3A]">
                    Basketball Culture &amp; Growth
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    {activeItem.data.cultureNotes}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#FEF08A]/70 border border-[#FACC15] space-y-1">
                  <div className="text-xs font-mono font-semibold text-[#1D4ED8]">
                    Historic Milestone
                  </div>
                  <p className="text-sm font-medium text-[#0B1F3A]">
                    {activeItem.data.famousMilestone}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onFilterByCountry(activeItem.data.name);
                      onClose();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#FACC15] hover:bg-[#FDE047] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Show {activeItem.data.name} Players &amp; Teams</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
