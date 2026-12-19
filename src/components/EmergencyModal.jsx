import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  X,
  ArrowRight,
  CalendarClock,
  ShieldAlert,
  Thermometer,
  Activity,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { EMERGENCY_INFO } from '../data/destinations';

export default function EmergencyModal({
  isOpen,
  destinations,
  onClose,
  onSwitchAlternative,
  onRescheduleStandby,
}) {
  if (!isOpen) return null;

  const altDest = destinations.find((d) => d.id === EMERGENCY_INFO.recommendedAlternativeId);
  const affectedDest = destinations.find((d) => d.id === EMERGENCY_INFO.affectedDestinationId);
  const backupDests = EMERGENCY_INFO.backupAlternativeIds
    .map((id) => destinations.find((d) => d.id === id))
    .filter(Boolean);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergency-modal-title"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          className="glass-panel-strong relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-rose-500/55 shadow-[0_0_60px_rgba(255,51,85,0.22)]"
        >
          {/* Emergency Header */}
          <div className="emergency-stripe flex items-start justify-between border-b border-rose-500/40 bg-[#1c0711]/95 px-6 py-4">
            <div className="flex items-start gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-400/60 bg-rose-500/25 text-rose-200">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-xl bg-rose-500/25" />
                <ShieldAlert className="relative h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-rose-300 uppercase">
                  Incident {EMERGENCY_INFO.incidentCode} · Suspended
                </div>
                <h2
                  id="emergency-modal-title"
                  className="font-display text-xl font-bold text-white"
                >
                  Temporal Emergency: {EMERGENCY_INFO.affectedName}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-1.5 text-rose-200/80 hover:bg-white/10 hover:text-white"
              aria-label="Close emergency dialog"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto p-6">
            <p className="text-sm leading-relaxed text-slate-200">
              {EMERGENCY_INFO.fullMessage}
            </p>

            {/* Telemetry Diagnostics Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-rose-500/30 bg-rose-950/25 p-3">
                <div className="flex items-center gap-1 font-mono text-[10px] text-rose-300 uppercase">
                  <Thermometer className="h-3 w-3" /> Throat Temp
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-white">
                  {EMERGENCY_INFO.apertureTemp}
                </div>
              </div>
              <div className="rounded-xl border border-rose-500/30 bg-rose-950/25 p-3">
                <div className="flex items-center gap-1 font-mono text-[10px] text-rose-300 uppercase">
                  <Activity className="h-3 w-3" /> Vacuum Flux
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-white">
                  {EMERGENCY_INFO.fluxVariance}
                </div>
              </div>
              <div className="col-span-2 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 sm:col-span-1">
                <div className="flex items-center gap-1 font-mono text-[10px] text-amber-300 uppercase">
                  <CalendarClock className="h-3 w-3" /> Stabilization ETA
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-white">
                  {EMERGENCY_INFO.stabilizationEta}
                </div>
              </div>
            </div>

            {/* Two Primary Working Resolution Actions */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {/* Option 1: Safe Alternative with 15% discount */}
              {altDest && (
                <div className="flex flex-col justify-between rounded-2xl border border-emerald-400/40 bg-emerald-500/8 p-4">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300 uppercase">
                      <CheckCircle2 className="h-3 w-3" /> Recommended Safe Reroute
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{altDest.name}</h3>
                    <div className="font-mono text-xs text-emerald-300">{altDest.period}</div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Jump immediately via an isolated lunar corridor with an automatic{' '}
                      <strong className="text-emerald-300">
                        {EMERGENCY_INFO.discountPercent}% Stability Discount
                      </strong>{' '}
                      applied to your fare.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSwitchAlternative(altDest, EMERGENCY_INFO.discountPercent)}
                    className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-400 px-4 py-2.5 text-xs font-bold text-[#040908] transition-all hover:brightness-110"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Switch to {altDest.name} (−{EMERGENCY_INFO.discountPercent}%)
                  </button>
                </div>
              )}

              {/* Option 2: +30 Day Standby Reschedule */}
              {affectedDest && (
                <div className="flex flex-col justify-between rounded-2xl border border-amber-400/40 bg-amber-500/8 p-4">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300 uppercase">
                      <CalendarClock className="h-3 w-3" /> Standby Window Hold
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Reschedule +{EMERGENCY_INFO.rescheduleOffsetDays} Days
                    </h3>
                    <div className="font-mono text-xs text-amber-200">{affectedDest.name}</div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Reserve priority standby clearance for <strong>Neo-Tokyo (2089 CE)</strong>{' '}
                      shifted +{EMERGENCY_INFO.rescheduleOffsetDays} days past projected thermal
                      equilibrium.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onRescheduleStandby(affectedDest, EMERGENCY_INFO.rescheduleOffsetDays)
                    }
                    className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-amber-400/60 bg-amber-500/20 px-4 py-2.5 text-xs font-bold text-amber-100 transition-all hover:bg-amber-500/35"
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Hold +{EMERGENCY_INFO.rescheduleOffsetDays} Day Standby
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Additional Backup Options */}
            <div className="mt-5">
              <div className="mb-2 font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                Other Open Alternative Corridors
              </div>
              <div className="flex flex-wrap gap-2">
                {backupDests.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onSwitchAlternative(d, EMERGENCY_INFO.discountPercent)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/22 bg-[#081713]/70 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-200"
                  >
                    {d.name} ({d.shortDate})
                    <ArrowRight className="h-3 w-3 text-emerald-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
