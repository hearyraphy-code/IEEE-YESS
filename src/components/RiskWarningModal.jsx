import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ShieldAlert, X, CheckSquare, Square, ArrowRight } from 'lucide-react';

export default function RiskWarningModal({ destination, onCancel, onConfirm }) {
  const [acknowledged, setAcknowledged] = useState(false);

  useEffect(() => {
    setAcknowledged(false);
  }, [destination?.id]);

  if (!destination) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="risk-gate-title"
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          className="glass-panel-strong relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-amber-400/50 shadow-[0_0_60px_rgba(255,176,32,0.18)]"
        >
          {/* Top Hazard Bar */}
          <div className="flex items-center justify-between border-b border-amber-400/30 bg-amber-500/15 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/50 bg-amber-500/20 text-amber-300">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold tracking-widest text-amber-300 uppercase">
                  Butterfly Effect · Risk Gate
                </div>
                <h2 id="risk-gate-title" className="font-display text-lg font-bold text-white">
                  Level {destination.riskLevel}: {destination.riskLabel}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onCancel}
              className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Cancel journey warning"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6">
            <p className="text-sm leading-relaxed text-slate-200">
              <strong className="text-amber-300">WARNING:</strong> You are requesting transit to{' '}
              <strong className="text-white">
                {destination.name} ({destination.period})
              </strong>
              , classified as a high-volatility temporal environment involving extreme physical,
              environmental, or causality-divergence risk.
            </p>

            <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-[#040c0a]/75 p-4 text-xs text-slate-300">
              <div className="font-mono text-[10px] font-bold tracking-wider text-emerald-300 uppercase">
                Active Safety Constraints
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>
                  <strong className="text-slate-100">Causality OS:</strong>{' '}
                  {destination.causalityOS}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>
                  <strong className="text-slate-100">Bio / Quarantine:</strong>{' '}
                  {destination.bioProtocol}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>
                  <strong className="text-slate-100">Mass Balance:</strong>{' '}
                  {destination.massBalanceNote}
                </span>
              </div>
            </div>

            {/* Mandatory Checkbox */}
            <button
              type="button"
              onClick={() => setAcknowledged((v) => !v)}
              className={`mt-5 flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                acknowledged
                  ? 'border-emerald-400/50 bg-emerald-500/12 text-emerald-100'
                  : 'border-amber-400/35 bg-[#081713]/70 text-slate-200 hover:border-amber-400/60'
              }`}
            >
              {acknowledged ? (
                <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
              ) : (
                <Square className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
              )}
              <span className="text-xs leading-relaxed">
                I accept Novikov self-consistency risks, entropy quarantine, and irreversible
                timeline divergence associated with <strong>{destination.name}</strong>.
              </span>
            </button>

            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onCancel}
                className="cursor-pointer rounded-xl border border-emerald-400/22 bg-[#081713]/80 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:border-[#d4af63]/45 hover:text-white"
              >
                Cancel Journey
              </button>
              <button
                type="button"
                disabled={!acknowledged}
                onClick={() => onConfirm(destination)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-bold transition-all ${
                  acknowledged
                    ? 'cursor-pointer bg-gradient-to-r from-amber-400 to-emerald-400 text-[#040908] shadow-[0_0_24px_rgba(255,176,32,0.3)] hover:brightness-110'
                    : 'cursor-not-allowed border border-emerald-400/22 bg-[#0d221c]/60 text-slate-500'
                }`}
              >
                Confirm &amp; Proceed to Booking
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
