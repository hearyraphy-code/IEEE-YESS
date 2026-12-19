import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Clock,
  MapPin,
  Lock,
  AlertTriangle,
  ShieldAlert,
  ArrowUpDown,
  Info,
  Sparkles,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { ERA_FILTERS } from '../data/destinations';

function getRiskBadge(dest) {
  if (dest.status === 'unavailable') {
    return {
      text: 'UNAVAILABLE · PRE-T₀',
      cls: 'border-amber-400/50 bg-amber-500/20 text-amber-200',
    };
  }
  if (dest.status === 'emergency') {
    return {
      text: 'EMERGENCY · SUSPENDED',
      cls: 'border-rose-400/60 bg-rose-500/25 text-rose-100',
    };
  }
  switch (dest.riskLevel) {
    case 1:
      return {
        text: 'LEVEL 1 · LOW RISK',
        cls: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
      };
    case 2:
      return {
        text: 'LEVEL 2 · MODERATE',
        cls: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
      };
    case 3:
      return {
        text: 'LEVEL 3 · HIGH RISK',
        cls: 'border-amber-400/50 bg-amber-500/20 text-amber-200',
      };
    default:
      return {
        text: 'LEVEL 4 · EXTREME',
        cls: 'border-rose-400/55 bg-rose-500/20 text-rose-200',
      };
  }
}

export default function TimelineSection({
  destinations,
  onSelectDetails,
  onBookDestination,
  onOpenEmergency,
}) {
  const [selectedEra, setSelectedEra] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('chronological'); // chronological | risk | available

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = destinations.filter((d) => {
      const eraOk = selectedEra === 'all' || d.era === selectedEra;
      if (!eraOk) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.era.toLowerCase().includes(q) ||
        d.period.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'risk') {
        return b.riskLevel - a.riskLevel || a.sortYear - b.sortYear;
      }
      if (sortBy === 'available') {
        const rank = (s) => (s === 'available' ? 0 : s === 'emergency' ? 1 : 2);
        return rank(a.status) - rank(b.status) || a.sortYear - b.sortYear;
      }
      return a.sortYear - b.sortYear;
    });

    return list;
  }, [destinations, selectedEra, searchQuery, sortBy]);

  return (
    <section id="destinations" className="relative z-10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-emerald-300 uppercase">
              <Compass className="h-3.5 w-3.5" />
              Interactive Timeline · Timeline Paradox
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Explore Corridors Across{' '}
              <span className="bg-gradient-to-r from-emerald-300 to-[#e5c67f] bg-clip-text text-transparent">
                Spacetime
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Select any epoch node along the chronological track, filter by historical era, or
              inspect real-time gateway status—including active epoch locks and corridor alerts.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Locked
            </span>
            <span className="inline-flex items-center gap-1.5 text-rose-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
              Emergency
            </span>
          </div>
        </div>

        {/* Interactive Horizontal Chronological Timeline Track */}
        <div className="glass-panel relative mb-8 overflow-x-auto rounded-2xl p-5 no-scrollbar">
          <div className="relative min-w-[760px] py-4">
            {/* Base gradient spacetime rail */}
            <div className="absolute left-6 right-6 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-amber-500/40 via-emerald-400/80 to-[#d4af63]/75" />
            <div className="relative grid grid-cols-9 gap-2">
              {destinations.map((dest) => {
                const isActiveEra = selectedEra === dest.era;
                const dotColor =
                  dest.status === 'unavailable'
                    ? 'border-amber-400 bg-amber-500/30 text-amber-200'
                    : dest.status === 'emergency'
                    ? 'border-rose-400 bg-rose-500/40 text-rose-100 animate-pulse'
                    : dest.id === 'kyoto-2026'
                    ? 'border-emerald-300 bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.9)]'
                    : 'border-emerald-400/70 bg-[#081713] hover:bg-emerald-400/30';

                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => onSelectDetails(dest)}
                    className="group relative flex cursor-pointer flex-col items-center text-center focus:outline-none"
                  >
                    <span
                      className={`mb-3 font-mono text-[10px] font-semibold transition-colors ${
                        dest.id === 'kyoto-2026'
                          ? 'text-emerald-300'
                          : dest.status === 'emergency'
                          ? 'text-rose-300'
                          : dest.status === 'unavailable'
                          ? 'text-amber-300'
                          : 'text-slate-400 group-hover:text-emerald-200'
                      }`}
                    >
                      {dest.shortDate}
                    </span>

                    <div
                      className={`relative z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover:scale-125 ${dotColor} ${
                        isActiveEra ? 'ring-4 ring-emerald-400/25' : ''
                      }`}
                    >
                      {dest.status === 'unavailable' && <Lock className="h-2.5 w-2.5" />}
                      {dest.status === 'emergency' && <AlertTriangle className="h-2.5 w-2.5" />}
                    </div>

                    <span className="mt-3 max-w-[92px] truncate text-[11px] font-medium text-slate-300 transition-colors group-hover:text-white">
                      {dest.name}
                    </span>
                    <span className="font-mono text-[9px] text-slate-500">
                      {dest.id === 'kyoto-2026' ? 'EPOCH WALL' : dest.era}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Filter Pills + Search + Sort Bar */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {ERA_FILTERS.map((era) => {
              const active = selectedEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedEra(era.id)}
                  className={`relative cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
                    active
                      ? 'border-emerald-400 bg-emerald-400/20 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.22)]'
                      : 'border-emerald-400/22/80 bg-[#081713]/60 text-slate-400 hover:border-[#d4af63]/45 hover:text-slate-200'
                  }`}
                >
                  {era.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search year, era, location..."
                className="w-full rounded-xl border border-emerald-400/22/80 bg-[#040c0a]/80 py-2 pl-9 pr-4 text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-400/60 focus:outline-none focus:ring-1 focus:ring-emerald-400/40 sm:w-56"
              />
            </div>

            <div className="flex items-center gap-1.5 rounded-xl border border-emerald-400/22/80 bg-[#040c0a]/80 p-1">
              <ArrowUpDown className="ml-2 h-3.5 w-3.5 text-slate-400" />
              {[
                { id: 'chronological', label: 'Time' },
                { id: 'risk', label: 'Risk' },
                { id: 'available', label: 'Open' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortBy(opt.id)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                    sortBy === opt.id
                      ? 'bg-emerald-400/20 text-emerald-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Destination Cards Grid */}
        {filteredDestinations.length === 0 ? (
          <div className="glass-panel rounded-2xl py-16 text-center">
            <p className="font-mono text-sm text-slate-300">
              No spacetime corridors match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedEra('all');
                setSearchQuery('');
              }}
              className="mt-4 cursor-pointer rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-4 py-2 font-mono text-xs text-emerald-200 hover:bg-emerald-500/25"
            >
              Reset Timeline Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredDestinations.map((dest) => {
                const badge = getRiskBadge(dest);
                const isUnavailable = dest.status === 'unavailable';
                const isEmergency = dest.status === 'emergency';

                return (
                  <motion.article
                    key={dest.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.32 }}
                    className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isEmergency
                        ? 'glass-panel animate-emergency-border border-rose-500/60'
                        : isUnavailable
                        ? 'glass-panel border-amber-500/35 opacity-90 hover:opacity-100'
                        : 'glass-panel border-white/10 hover:-translate-y-1 hover:border-emerald-400/45 hover:shadow-[0_14px_40px_rgba(16,185,129,0.12)]'
                    }`}
                  >
                    {/* Card Image Header */}
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${dest.fallbackGradient}`}
                    >
                      <img
                        src={dest.image}
                        alt={`${dest.name} — ${dest.period}`}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-700 ${
                          isUnavailable
                            ? 'grayscale-[55%] brightness-75 group-hover:grayscale-[35%]'
                            : 'group-hover:scale-105'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06120f] via-[#06120f]/35 to-transparent" />

                      {isUnavailable && (
                        <div className="pointer-events-none absolute inset-0 hazard-stripe opacity-60" />
                      )}

                      {/* Top Badges */}
                      <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
                        <span className="rounded-md border border-white/15 bg-[#040c0a]/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-200 backdrop-blur-md">
                          {dest.era.toUpperCase()}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] font-bold tracking-wide backdrop-blur-md ${badge.cls}`}
                        >
                          {isUnavailable && <Lock className="h-3 w-3" />}
                          {isEmergency && <ShieldAlert className="h-3 w-3" />}
                          {badge.text}
                        </span>
                      </div>

                      {/* Temporal Offset Overlay */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                        <div>
                          <div className="font-mono text-[11px] font-semibold text-emerald-300">
                            {dest.period}
                          </div>
                          <h3 className="font-display text-xl font-bold text-white drop-shadow">
                            {dest.name}
                          </h3>
                        </div>
                        <span className="rounded border border-white/10 bg-[#040c0a]/80 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                          {dest.temporalOffset}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm leading-relaxed text-slate-300">
                        {dest.description}
                      </p>

                      {/* Inline Lock / Emergency Callout */}
                      {isUnavailable && (
                        <div className="mt-3 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 font-mono text-[11px] text-amber-200">
                          <strong>Pre-T₀ Lock:</strong> No receiving Chronogate existed before
                          2026 CE. Bookings disabled.
                        </div>
                      )}
                      {isEmergency && (
                        <div className="mt-3 rounded-lg border border-rose-500/45 bg-rose-500/15 px-3 py-2 font-mono text-[11px] text-rose-100">
                          <strong>Mouth B Alert:</strong> Hawking spike active. Reroute to Luna Base
                          (−15%) or hold standby.
                        </div>
                      )}

                      {/* Key Specs */}
                      <div className="mt-4 grid grid-cols-2 gap-2 border-y border-white/10 py-3 font-mono text-[11px]">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span className="truncate">{dest.duration.split('(')[0].trim()}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#d4af63]" />
                          <span className="truncate">{dest.location.split(',')[0]}</span>
                        </div>
                        <div className="col-span-2 flex items-center justify-between text-[10px] text-slate-400">
                          <span>{dest.transitClass}</span>
                          <span className="font-semibold text-white">
                            {isUnavailable
                              ? 'OFFLINE'
                              : `$${dest.basePriceUSD.toLocaleString()}`}
                          </span>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-4 flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectDetails(dest)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-emerald-400/22 bg-[#081713]/80 px-3 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-200"
                        >
                          <Info className="h-3.5 w-3.5" />
                          {isUnavailable ? 'Why Locked?' : 'Protocol & Details'}
                        </button>

                        {isUnavailable ? (
                          <button
                            type="button"
                            disabled
                            className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 font-mono text-[11px] font-semibold text-amber-300/70"
                          >
                            <Lock className="h-3.5 w-3.5" />
                            Unavailable
                          </button>
                        ) : isEmergency ? (
                          <button
                            type="button"
                            onClick={onOpenEmergency}
                            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-400/60 bg-rose-500/25 px-3 py-2.5 text-xs font-bold text-rose-50 transition-all hover:bg-rose-500/40"
                          >
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Reroute
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onBookDestination(dest)}
                            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-[#d4af63] px-3 py-2.5 text-xs font-bold text-[#040908] transition-all hover:brightness-110 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]"
                          >
                            {dest.isHighRisk ? (
                              <>
                                <AlertTriangle className="h-3.5 w-3.5" />
                                Book (Risk Gate)
                              </>
                            ) : (
                              <>
                                <Sparkles className="h-3.5 w-3.5" />
                                Book Journey
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {dest.id === 'luna-2145' && (
                        <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified Safe Alternative for Neo-Tokyo Alert (−15%)
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
