import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  BASKETBALL_RULES,
  COUNTRIES_DATA,
  CountryFilter,
  EXTRA_PLAYERS,
  EXTRA_TEAMS,
  FAMOUS_PLAYERS,
  FAMOUS_TEAMS,
  HERO_DATA,
  LEAGUE_COMPARISON,
  WHAT_IS_BASKETBALL,
} from './data/basketballData';
import { Navbar } from './components/Navbar';
import { FilterToolbar } from './components/FilterToolbar';
import {
  PlayerVisualTop,
  ResilientImage,
  RuleDiagramTop,
  TeamVisualTop,
} from './components/VisualHeaders';
import { DetailDrawer, DrawerEntity } from './components/DetailDrawer';
import { CourtPositionsExplorer } from './components/CourtPositionsExplorer';
import { CountryFlag } from './components/CountryFlag';

type PositionFilter = 'All' | 'Guard' | 'Forward' | 'Center';

const ALL_PLAYERS = [...FAMOUS_PLAYERS, ...EXTRA_PLAYERS];
const ALL_TEAMS = [...FAMOUS_TEAMS, ...EXTRA_TEAMS];

const HERO_FEATURED_IDS = ['lebron-james', 'stephen-curry', 'kevin-durant'] as const;

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<CountryFilter>('All');
  const [selectedPosition, setSelectedPosition] = useState<PositionFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDrawer, setActiveDrawer] = useState<DrawerEntity | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const heroFeaturedPlayers = useMemo(() => {
    return HERO_FEATURED_IDS.map((id) => ALL_PLAYERS.find((p) => p.id === id)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );
  }, []);

  const filteredPlayers = useMemo(() => {
    return ALL_PLAYERS.filter((player) => {
      const matchesCountry =
        selectedCountry === 'All' || player.country === selectedCountry;
      if (!matchesCountry) return false;

      const matchesPosition =
        selectedPosition === 'All' ||
        player.position.toLowerCase().includes(selectedPosition.toLowerCase());
      if (!matchesPosition) return false;

      if (!normalizedQuery) return true;
      return (
        player.name.toLowerCase().includes(normalizedQuery) ||
        player.country.toLowerCase().includes(normalizedQuery) ||
        player.team.toLowerCase().includes(normalizedQuery) ||
        player.position.toLowerCase().includes(normalizedQuery) ||
        player.summary.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCountry, selectedPosition, normalizedQuery]);

  const filteredTeams = useMemo(() => {
    return ALL_TEAMS.filter((team) => {
      const matchesCountry =
        selectedCountry === 'All' || team.country === selectedCountry;
      if (!matchesCountry) return false;
      if (!normalizedQuery) return true;
      return (
        team.name.toLowerCase().includes(normalizedQuery) ||
        team.country.toLowerCase().includes(normalizedQuery) ||
        team.league.toLowerCase().includes(normalizedQuery) ||
        team.city.toLowerCase().includes(normalizedQuery) ||
        team.summary.toLowerCase().includes(normalizedQuery) ||
        team.keyPlayers.some((p) => p.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [selectedCountry, normalizedQuery]);

  const filteredRules = useMemo(() => {
    if (!normalizedQuery) return BASKETBALL_RULES;
    return BASKETBALL_RULES.filter(
      (rule) =>
        rule.title.toLowerCase().includes(normalizedQuery) ||
        rule.category.toLowerCase().includes(normalizedQuery) ||
        rule.summary.toLowerCase().includes(normalizedQuery) ||
        rule.fullExplanation.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredCountries = useMemo(() => {
    return COUNTRIES_DATA.filter((country) => {
      const matchesCountry =
        selectedCountry === 'All' || country.name === selectedCountry;
      if (!matchesCountry) return false;
      if (!normalizedQuery) return true;
      return (
        country.name.toLowerCase().includes(normalizedQuery) ||
        country.headline.toLowerCase().includes(normalizedQuery) ||
        country.leagueName.toLowerCase().includes(normalizedQuery) ||
        country.summary.toLowerCase().includes(normalizedQuery) ||
        country.topExport.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCountry, normalizedQuery]);

  const showOverviewSection = useMemo(() => {
    if (selectedCountry !== 'All') return false;
    if (!normalizedQuery) return true;
    const overviewText = [
      WHAT_IS_BASKETBALL.title,
      WHAT_IS_BASKETBALL.subtitle,
      ...WHAT_IS_BASKETBALL.paragraphs,
    ]
      .join(' ')
      .toLowerCase();
    return overviewText.includes(normalizedQuery);
  }, [selectedCountry, normalizedQuery]);

  const totalMatches =
    filteredPlayers.length +
    filteredTeams.length +
    filteredCountries.length +
    (normalizedQuery ? filteredRules.length : 0);

  const isFiltering =
    selectedCountry !== 'All' ||
    selectedPosition !== 'All' ||
    normalizedQuery.length > 0;

  const handleResetFilters = () => {
    setSelectedCountry('All');
    setSelectedPosition('All');
    setSearchQuery('');
  };

  const handleNavigateRules = () => {
    const el = document.getElementById('rules');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCountryFilterFromCard = (country: CountryFilter) => {
    setSelectedCountry(country);
    const playersEl = document.getElementById('players');
    if (playersEl) {
      playersEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectExamplePlayer = (playerId: string) => {
    const found = ALL_PLAYERS.find((p) => p.id === playerId);
    if (found) {
      setActiveDrawer({ type: 'player', data: found });
    }
  };

  const drawerNavigation = useMemo(() => {
    if (!activeDrawer) {
      return { hasPrev: false, hasNext: false, positionLabel: undefined };
    }

    if (activeDrawer.type === 'player') {
      const idx = filteredPlayers.findIndex((p) => p.id === activeDrawer.data.id);
      if (idx === -1) return { hasPrev: false, hasNext: false, positionLabel: undefined };
      return {
        hasPrev: idx > 0,
        hasNext: idx < filteredPlayers.length - 1,
        positionLabel: `${idx + 1} / ${filteredPlayers.length}`,
        onPrev: () => setActiveDrawer({ type: 'player', data: filteredPlayers[idx - 1] }),
        onNext: () => setActiveDrawer({ type: 'player', data: filteredPlayers[idx + 1] }),
      };
    }

    if (activeDrawer.type === 'team') {
      const idx = filteredTeams.findIndex((t) => t.id === activeDrawer.data.id);
      if (idx === -1) return { hasPrev: false, hasNext: false, positionLabel: undefined };
      return {
        hasPrev: idx > 0,
        hasNext: idx < filteredTeams.length - 1,
        positionLabel: `${idx + 1} / ${filteredTeams.length}`,
        onPrev: () => setActiveDrawer({ type: 'team', data: filteredTeams[idx - 1] }),
        onNext: () => setActiveDrawer({ type: 'team', data: filteredTeams[idx + 1] }),
      };
    }

    if (activeDrawer.type === 'rule') {
      const idx = filteredRules.findIndex((r) => r.id === activeDrawer.data.id);
      if (idx === -1) return { hasPrev: false, hasNext: false, positionLabel: undefined };
      return {
        hasPrev: idx > 0,
        hasNext: idx < filteredRules.length - 1,
        positionLabel: `${idx + 1} / ${filteredRules.length}`,
        onPrev: () => setActiveDrawer({ type: 'rule', data: filteredRules[idx - 1] }),
        onNext: () => setActiveDrawer({ type: 'rule', data: filteredRules[idx + 1] }),
      };
    }

    const idx = filteredCountries.findIndex((c) => c.id === activeDrawer.data.id);
    if (idx === -1) return { hasPrev: false, hasNext: false, positionLabel: undefined };
    return {
      hasPrev: idx > 0,
      hasNext: idx < filteredCountries.length - 1,
      positionLabel: `${idx + 1} / ${filteredCountries.length}`,
      onPrev: () => setActiveDrawer({ type: 'country', data: filteredCountries[idx - 1] }),
      onNext: () => setActiveDrawer({ type: 'country', data: filteredCountries[idx + 1] }),
    };
  }, [activeDrawer, filteredPlayers, filteredTeams, filteredRules, filteredCountries]);

  return (
    <div id="top" className="min-h-screen bg-white text-[#0B1F3A] flex flex-col">
      <Navbar
        onNavigateRules={handleNavigateRules}
        onNavigateOverview={handleResetFilters}
      />

      <FilterToolbar
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalMatches={totalMatches}
      />

      <main className="flex-1">
        {/* Hero Section: Upar Bari Pic + Neeche Title & 3 Mashhoor Players */}
        {!isFiltering && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-14">
            {/* Big Hero Image on Top */}
            <div className="rounded-2xl overflow-hidden border border-blue-200 bg-white shadow-sm">
              <ResilientImage
                src={HERO_DATA.image}
                alt={HERO_DATA.imageAlt}
                fallbackTitle="Courtline Basketball Arena"
                aspectClass="aspect-[16/9]"
              />
            </div>

            {/* Hero Editorial Copy Below */}
            <div className="mt-8 max-w-3xl space-y-4">
              <p className="text-xs font-mono font-semibold tracking-wider uppercase text-[#1D4ED8]">
                {HERO_DATA.kicker}
              </p>
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#0B1F3A] leading-[1.04] text-balance"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {HERO_DATA.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {HERO_DATA.subtitle}
              </p>

              {/* Bright Yellow Highlight Callout */}
              <div className="p-4 rounded-xl bg-[#FEF08A]/65 border border-[#FACC15] text-sm text-[#0B1F3A] leading-relaxed">
                {HERO_DATA.highlightNote}
              </div>
            </div>

            {/* Neeche 3 Mashhoor Players Spotlight: LeBron James, Stephen Curry, Kevin Durant */}
            <div className="mt-10 pt-8 border-t border-blue-100">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                    Featured Superstars
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    3 Iconic Basketball Legends
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  Click any player card for complete career stats
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {heroFeaturedPlayers.map((player) => (
                  <button
                    key={player.id}
                    type="button"
                    onClick={() => setActiveDrawer({ type: 'player', data: player })}
                    className="group text-left rounded-xl border border-blue-200 bg-white overflow-hidden hover:border-[#1D4ED8] hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    {/* Top Portrait Photo */}
                    <ResilientImage
                      src={player.image!}
                      alt={player.imageAlt || player.name}
                      fallbackTitle={player.name}
                      aspectClass="aspect-[4/3]"
                      objectPositionClass="object-top"
                    />

                    {/* Bottom Name, Country Flag & Key Stat */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-slate-600">
                          <CountryFlag country={player.country} className="w-5 h-3.5" />
                          <span className="font-semibold text-[#0B1F3A]">
                            {player.country}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>#{player.jerseyNumber}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{player.team}</span>
                        </div>
                        <h3
                          className="text-2xl sm:text-[1.7rem] font-bold text-[#0B1F3A] group-hover:text-[#1D4ED8] transition-colors leading-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {player.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {player.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-blue-50 flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                        <span className="font-mono tabular-nums text-[#0B1F3A] underline decoration-[#FACC15] decoration-2 underline-offset-4">
                          {player.stats[0].label}: {player.stats[0].value}
                        </span>
                        <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                          Stats <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Active Filter Context Bar */}
        {isFiltering && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-2">
            <div className="p-4 rounded-xl bg-[#FEF08A]/70 border border-[#FACC15] flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-[#0B1F3A] flex flex-wrap items-center gap-2">
                {selectedCountry !== 'All' && (
                  <CountryFlag country={selectedCountry} className="w-5 h-3.5" />
                )}
                <span>
                  Showing results
                  {selectedCountry !== 'All' && (
                    <>
                      {' '}
                      for <strong className="font-semibold">{selectedCountry}</strong>
                    </>
                  )}
                  {selectedPosition !== 'All' && (
                    <>
                      {' '}
                      · Position: <strong className="font-semibold">{selectedPosition}</strong>
                    </>
                  )}
                  {normalizedQuery && (
                    <>
                      {' '}
                      matching{' '}
                      <strong className="font-semibold">&ldquo;{searchQuery.trim()}&rdquo;</strong>
                    </>
                  )}
                </span>
                <span className="text-slate-700 font-mono text-xs tabular-nums">
                  ({filteredPlayers.length} players · {filteredTeams.length} teams ·{' '}
                  {filteredCountries.length}{' '}
                  {filteredCountries.length === 1 ? 'country' : 'countries'})
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] bg-white border border-blue-200 rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          </section>
        )}

        {/* Empty State if nothing matches */}
        {totalMatches === 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="p-8 sm:p-12 rounded-xl border border-blue-100 bg-[#EFF6FF]/50 text-center max-w-xl mx-auto space-y-4">
              <h2
                className="text-2xl font-bold text-[#0B1F3A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Koi Result Nahi Mila
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Aapke active filter ya search query ke mutabiq koi player, team, rule ya country
                record nahi mila. Filter reset karke dobara check karein.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#FACC15] hover:bg-[#FDE047] rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Show All Basketball Content</span>
              </button>
            </div>
          </section>
        )}

        {/* Section 01: Basketball Kya Hai */}
        {showOverviewSection && (
          <section
            id="overview"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-blue-100 scroll-mt-20"
          >
            <div className="mb-8">
              <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                {WHAT_IS_BASKETBALL.sectionNumber}. Overview
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] mt-1"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {WHAT_IS_BASKETBALL.title}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {WHAT_IS_BASKETBALL.subtitle}
              </p>
            </div>

            {/* Picture on Top */}
            <div className="rounded-xl overflow-hidden border border-blue-100 bg-white">
              <ResilientImage
                src={WHAT_IS_BASKETBALL.image}
                alt={WHAT_IS_BASKETBALL.imageAlt}
                fallbackTitle="Basketball History & Court"
                aspectClass="aspect-[16/9] sm:aspect-[21/9]"
              />
            </div>
            <p className="text-xs text-slate-500 italic mt-2.5">
              {WHAT_IS_BASKETBALL.caption}
            </p>

            {/* Text Below */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mt-8">
              {WHAT_IS_BASKETBALL.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base text-slate-700 leading-relaxed max-w-prose"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Key Figures Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
              {WHAT_IS_BASKETBALL.keyFigures.map((item, idx) => (
                <div
                  key={item.label}
                  className={`p-4 rounded-xl border ${
                    idx === 0
                      ? 'bg-[#FEF08A]/70 border-[#FACC15]'
                      : 'bg-[#EFF6FF]/60 border-blue-100'
                  }`}
                >
                  <div className="text-xs text-slate-600">{item.label}</div>
                  <div className="text-lg sm:text-xl font-semibold font-mono text-[#0B1F3A] mt-1 tabular-nums">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive 5-Position Court Guide */}
            <CourtPositionsExplorer onSelectExamplePlayer={handleSelectExamplePlayer} />
          </section>
        )}

        {/* Section 02: Famous Players */}
        {(filteredPlayers.length > 0 || selectedPosition !== 'All') && (
          <section
            id="players"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-blue-100 scroll-mt-20"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                  02. Legends &amp; Active Stars
                </span>
                <h2
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] mt-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Famous Players
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  USA, China, Philippines aur Canada ke iconic basketball players—career stats
                  dekhne ke liye card par click karein.
                </p>
              </div>

              {/* Position Sub-Filter Tabs */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {(['All', 'Guard', 'Forward', 'Center'] as PositionFilter[]).map((pos) => {
                  const isActive = selectedPosition === pos;
                  return (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setSelectedPosition(pos)}
                      aria-pressed={isActive}
                      className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FACC15] text-[#0B1F3A]'
                          : 'bg-[#EFF6FF]/60 text-[#0B1F3A] border border-blue-200 hover:bg-[#FEF08A]'
                      }`}
                    >
                      {pos === 'All' ? 'All Positions' : `${pos}s`}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredPlayers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlayers.map((player) => (
                  <button
                    key={player.id}
                    type="button"
                    onClick={() => setActiveDrawer({ type: 'player', data: player })}
                    className="group text-left rounded-xl border border-blue-200 bg-white overflow-hidden hover:border-[#1D4ED8] hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    {/* Top Visual */}
                    <PlayerVisualTop
                      name={player.name}
                      jerseyNumber={player.jerseyNumber}
                      country={player.country}
                      team={player.team}
                      image={player.image}
                      imageAlt={player.imageAlt}
                    />

                    {/* Bottom Text with Country Flag */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-slate-600">
                          <CountryFlag country={player.country} className="w-5 h-3.5" />
                          <span className="font-semibold text-[#0B1F3A]">
                            {player.country}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{player.position}</span>
                          <span aria-hidden="true">·</span>
                          <span>{player.era}</span>
                        </div>
                        <h3
                          className="text-2xl font-bold text-[#0B1F3A] group-hover:text-[#1D4ED8] transition-colors"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {player.name}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {player.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-blue-50 flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                        <span className="font-mono tabular-nums text-[#0B1F3A]">
                          {player.stats[0].label}: {player.stats[0].value}
                        </span>
                        <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                          View Stats <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-xl border border-blue-100 bg-[#EFF6FF]/50 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  {selectedCountry} mein koi {selectedPosition} player record nahi mila.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPosition('All')}
                  className="px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] bg-[#FACC15] rounded-lg cursor-pointer"
                >
                  Show All Positions
                </button>
              </div>
            )}
          </section>
        )}

        {/* Section 03: Famous Teams */}
        {filteredTeams.length > 0 && (
          <section
            id="teams"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-blue-100 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                  03. Championship Franchises
                </span>
                <h2
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] mt-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Famous Teams
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  NBA, CBA, PBA aur FIBA ki sab se mashhoor aur championship-winning clubs.
                </p>
              </div>
              <span className="text-xs font-mono text-[#1D4ED8] tabular-nums">
                Showing {filteredTeams.length} teams
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeams.map((team) => (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => setActiveDrawer({ type: 'team', data: team })}
                  className="group text-left rounded-xl border border-blue-200 bg-white overflow-hidden hover:border-[#1D4ED8] hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {/* Top Visual with Flag */}
                  <TeamVisualTop
                    shortCode={team.shortCode}
                    country={team.country}
                    league={team.league}
                    championships={team.championships}
                  />

                  {/* Bottom Text with Country Flag */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <CountryFlag country={team.country} className="w-5 h-3.5" />
                        <span className="font-semibold text-[#0B1F3A]">
                          {team.country}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{team.city}</span>
                        <span aria-hidden="true">·</span>
                        <span>Est. {team.founded}</span>
                      </div>
                      <h3
                        className="text-2xl font-bold text-[#0B1F3A] group-hover:text-[#1D4ED8] transition-colors"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {team.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {team.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-blue-50 flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                      <span>{team.league} Franchise</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Team Record <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Section 04: Official Rules */}
        {filteredRules.length > 0 && (
          <section
            id="rules"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-blue-100 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                  04. How the Game Is Officiated
                </span>
                <h2
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] mt-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Basketball Rules
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Court par khelne ke 5 buniyadi rules—diagram upar, simple Roman Urdu aur English
                  explanation neeche.
                </p>
              </div>
              <span className="text-xs font-mono text-[#1D4ED8] tabular-nums">
                {filteredRules.length} core rules
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRules.map((rule) => (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => setActiveDrawer({ type: 'rule', data: rule })}
                  className="group text-left rounded-xl border border-blue-200 bg-white overflow-hidden hover:border-[#1D4ED8] hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {/* Top Visual Diagram */}
                  <RuleDiagramTop
                    diagramType={rule.diagramType}
                    keyMetric={rule.keyMetric}
                  />

                  {/* Bottom Text */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="font-mono font-semibold text-[#1D4ED8]">
                          Rule {rule.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rule.category}</span>
                      </div>
                      <h3
                        className="text-2xl font-bold text-[#0B1F3A] group-hover:text-[#1D4ED8] transition-colors"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {rule.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {rule.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-blue-50 flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                      <span>Full Breakdown</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Read Rule <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Clean NBA vs FIBA Comparison Strip */}
            {!normalizedQuery && (
              <div className="mt-10 rounded-xl border border-blue-200 bg-white overflow-hidden">
                <div className="px-5 py-4 bg-[#FEF08A]/75 border-b border-[#FACC15] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3
                    className="text-xl font-bold text-[#0B1F3A]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    NBA vs. FIBA (International) Rules Comparison
                  </h3>
                  <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                    Quick Reference Table
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-blue-100 bg-[#EFF6FF]/60 text-xs font-mono text-slate-600">
                        <th className="py-3 px-5 font-medium">Rule Area</th>
                        <th className="py-3 px-5 font-semibold text-[#0B1F3A]">
                          NBA (USA &amp; Toronto)
                        </th>
                        <th className="py-3 px-5 font-semibold text-[#1D4ED8]">
                          FIBA / CBA / Olympics
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-100">
                      {LEAGUE_COMPARISON.map((row) => (
                        <tr key={row.metric}>
                          <td className="py-3.5 px-5 font-medium text-[#0B1F3A]">
                            {row.metric}
                          </td>
                          <td className="py-3.5 px-5 font-mono text-xs sm:text-sm text-slate-700 tabular-nums">
                            {row.nba}
                          </td>
                          <td className="py-3.5 px-5 font-mono text-xs sm:text-sm text-slate-700 tabular-nums">
                            {row.fiba}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Section 05: Countries Spotlight */}
        {filteredCountries.length > 0 && (
          <section
            id="countries"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-blue-100 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                  05. Global Basketball Hubs
                </span>
                <h2
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] mt-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Featured Countries
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  USA, China, Philippines aur Canada—har mulk ki league, history aur top players.
                </p>
              </div>
              <span className="text-xs font-mono text-[#1D4ED8] tabular-nums">
                {filteredCountries.length}{' '}
                {filteredCountries.length === 1 ? 'country' : 'countries'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCountries.map((country) => (
                <article
                  key={country.id}
                  className="rounded-xl border border-blue-200 bg-white overflow-hidden flex flex-col hover:border-[#1D4ED8] transition-colors"
                >
                  {/* Upar Pic */}
                  <ResilientImage
                    src={country.image}
                    alt={country.imageAlt}
                    fallbackTitle={`${country.name} Basketball`}
                    aspectClass="aspect-[4/3]"
                  />

                  {/* Neeche Likha Ho with Country Flag */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span>{country.governingBody}</span>
                        <span aria-hidden="true">·</span>
                        <span>{country.leagueName}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CountryFlag country={country.name} className="w-8 h-5" />
                        <h3
                          className="text-3xl font-bold text-[#0B1F3A] tracking-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {country.name}
                        </h3>
                      </div>
                      <p className="text-sm font-semibold text-[#1D4ED8]">
                        {country.headline}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {country.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-blue-50 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDrawer({ type: 'country', data: country })
                        }
                        className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1F3A] bg-[#FACC15] hover:bg-[#FDE047] rounded-lg transition-colors cursor-pointer"
                      >
                        Country Profile &amp; Stats
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCountryFilterFromCard(country.name)}
                        className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#1D4ED8] bg-[#EFF6FF] border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                      >
                        Filter {country.name}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-blue-100 bg-[#EFF6FF]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span
              className="text-xl font-bold text-[#1D4ED8]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Courtline
            </span>
            <p className="text-xs text-slate-600">
              Minimal Basketball Guide in Roman Urdu &amp; English · USA, China, Philippines, Canada.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                handleResetFilters();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1D4ED8] cursor-pointer"
            >
              Back to Top
            </button>
            <a href="#players" className="hover:text-[#1D4ED8]">
              Players
            </a>
            <a href="#teams" className="hover:text-[#1D4ED8]">
              Teams
            </a>
            <a href="#rules" className="hover:text-[#1D4ED8]">
              Rules
            </a>
            <a href="#countries" className="hover:text-[#1D4ED8]">
              Countries
            </a>
          </div>
        </div>
        <div className="border-t border-blue-200/70 bg-[#FEF08A]/55">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 text-center">
            <p className="text-xs sm:text-sm font-semibold text-[#0B1F3A]">
              Made by Iqra Ilyas for Assignment
            </p>
          </div>
        </div>
      </footer>

      {/* Slide-Over Detail Drawer */}
      <DetailDrawer
        activeItem={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        onFilterByCountry={handleCountryFilterFromCard}
        onPrev={drawerNavigation.onPrev}
        onNext={drawerNavigation.onNext}
        hasPrev={drawerNavigation.hasPrev}
        hasNext={drawerNavigation.hasNext}
        positionLabel={drawerNavigation.positionLabel}
      />
    </div>
  );
}
