import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Lock,
  AlertTriangle,
  ShieldCheck,
  Thermometer,
  Wind,
  Gauge,
  Radio,
  Scale,
  Bug,
  Cpu,
  ArrowRight,
  Clock,
  MapPin,
} from 'lucide-react';

export default function DestinationModal({
  destination,
  allDestinations,
  onClose,
  onBook,
  onSelectAlternative,
  onOpenEmergency,
}) {
  if (!destination) return null;

  const isUnavailable = destination.status === 'unavailable';
  const isEmergency = destination.status === 'emergency';
  const altDest = destination.recommendedAlternativeId
    ? allDestinations.find((d) => d.id === destination.recommendedAlternativeId)
    : null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-modal-title"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.28 }}
          className="glass-panel-strong relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#040c0a]/80 text-slate-200 backdrop-blur-md transition-colors hover:border-emerald-400/60 hover:text-white"
            aria-label="Close destination details"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Hero visual banner */}
          <div className="relative h-56 shrink-0 overflow-hidden sm:h-64">
            <img
              src={destination.image}
              alt={destination.name}
              className={`h-full w-full object-cover ${
                isUnavailable ? 'grayscale-[45%] brightness-75' : ''
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06120f] via-[#06120f]/45 to-transparent" />
            <div className="absolute bottom-5 left-6 right-14">
              <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="rounded border border-emerald-400/40 bg-[#040c0a]/75 px-2 py-0.5 text-emerald-200">
                  {destination.era} · {destination.period}
                </span>
                <span className="rounded border border-white/15 bg-[#040c0a]/75 px-2 py-0.5 text-slate-300">
                  {destination.coords.frame}
                </span>
              </div>
              <h2
                id="dest-modal-title"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {destination.name}
              </h2>
              <p className="mt-0.5 text-sm text-emerald-100/80">{destination.subtitle}</p>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto p-6">
            {/* Unavailable / Emergency Notice */}
            {isUnavailable && (
              <div className="mb-6 rounded-xl border border-amber-400/50 bg-amber-500/12 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-200 uppercase">
                  <Lock className="h-4 w-4" />
                  {destination.unavailableReason}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-amber-100/90">
                  {destination.unavailableDetail}
                </p>
                {altDest && (
                  <button
                    type="button"
                    onClick={() => onSelectAlternative(altDest)}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
                  >
                    Explore Available Alternative: {altDest.name} ({altDest.period})
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            {isEmergency && (
              <div className="mb-6 rounded-xl border border-rose-500/60 bg-rose-500/15 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-rose-200 uppercase">
                  <AlertTriangle className="h-4 w-4" />
                  Active Temporal Emergency — Transit Suspended
                </div>
                <p className="mt-2 text-sm text-rose-100/90">
                  Hawking feedback spike detected at Mouth B. Automated damping shutters have
                  locked this corridor until thermal stabilization (~30 Earth-days).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenEmergency();
                  }}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300/60 bg-rose-500/30 px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-rose-500/45"
                >
                  Open Reroute &amp; Standby Rescheduling
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Overview & Quick Specs */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="mb-2 font-mono text-xs font-bold tracking-widest text-emerald-300 uppercase">
                  Expedition Dossier
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {destination.longDescription}
                </p>

                <h4 className="mb-2.5 mt-5 font-mono text-xs font-bold tracking-widest text-[#e5c67f] uppercase">
                  Highlights &amp; Observations
                </h4>
                <ul className="space-y-2">
                  {destination.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-200">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      {h}
                    </li>
                  ))}
                </ul>

                <h4 className="mb-2.5 mt-5 font-mono text-xs font-bold tracking-widest text-amber-300 uppercase">
                  Travel Restrictions &amp; Rules
                </h4>
                <ul className="space-y-2">
                  {destination.rules.map((r) => (
                    <li
                      key={r}
                      className="flex items-start gap-2 rounded-lg border border-white/5 bg-[#040c0a]/60 px-3 py-2 text-xs text-slate-300"
                    >
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Physics Telemetry Column */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-xl border border-white/10 bg-[#040c0a]/70 p-4">
                  <div className="mb-3 font-mono text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                    Physics &amp; Causality Protocol
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#e5c67f]" />
                      <div>
                        <div className="font-mono text-[10px] text-slate-400 uppercase">
                          Causality OS
                        </div>
                        <div className="font-medium text-slate-100">{destination.causalityOS}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Bug className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <div>
                        <div className="font-mono text-[10px] text-slate-400 uppercase">
                          Biological Protocol
                        </div>
                        <div className="font-medium text-slate-100">{destination.bioProtocol}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Scale className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <div>
                        <div className="font-mono text-[10px] text-slate-400 uppercase">
                          Mass-Balance Rule
                        </div>
                        <div className="font-medium text-slate-100">
                          {destination.massBalanceNote}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#040c0a]/70 p-4">
                  <div className="mb-3 font-mono text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                    Environmental Telemetry
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
                        <Gauge className="h-3 w-3 text-emerald-400" /> Gravity
                      </div>
                      <div className="mt-0.5 font-mono text-slate-100">
                        {destination.environment.gravity}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
                        <Thermometer className="h-3 w-3 text-amber-400" /> Temp
                      </div>
                      <div className="mt-0.5 font-mono text-slate-100">
                        {destination.environment.temperature}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
                        <Wind className="h-3 w-3 text-emerald-400" /> Atmosphere
                      </div>
                      <div className="mt-0.5 font-mono text-slate-100">
                        {destination.environment.atmosphere}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
                        <Radio className="h-3 w-3 text-rose-400" /> Radiation / Stability
                      </div>
                      <div className="mt-0.5 font-mono text-slate-100">
                        {destination.environment.radiation}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#040c0a]/60 px-4 py-3 font-mono text-[11px] text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-emerald-300" />
                    {destination.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#e5c67f]" />
                    {destination.coords.lat}, {destination.coords.lon}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky modal footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#040c0a]/90 px-6 py-4">
            <div>
              <div className="font-mono text-[10px] text-slate-400 uppercase">
                Fare per Traveler · {destination.transitClass}
              </div>
              <div className="font-display text-xl font-bold text-white">
                {isUnavailable ? 'Corridor Locked' : `$${destination.basePriceUSD.toLocaleString()}`}
                {!isUnavailable && (
                  <span className="ml-2 font-mono text-[11px] font-normal text-emerald-300">
                    ({destination.exoticEnergyGJ} GJ aperture draw)
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-emerald-400/22 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:border-[#d4af63]/45 hover:text-white"
              >
                Close
              </button>

              {isUnavailable ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-2.5 font-mono text-xs font-semibold text-amber-300/70"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Booking Disabled
                </button>
              ) : isEmergency ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenEmergency();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-rose-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-400"
                >
                  View Reroute Options
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onBook(destination)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-[#d4af63] px-5 py-2.5 text-xs font-bold text-[#040908] shadow-[0_0_24px_rgba(16,185,129,0.28)] hover:brightness-110"
                >
                  Proceed to Book
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
