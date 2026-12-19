import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ticket, Copy, Trash2, Scale, Calendar } from 'lucide-react';

export default function MyBookingsDrawer({ isOpen, bookings, onClose, onDelete, onCopy }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
        />

        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          className="glass-panel-strong relative z-10 flex h-full w-full max-w-md flex-col border-l border-emerald-400/25"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <Ticket className="h-5 w-5 text-emerald-300" />
              <div>
                <h2 className="font-display text-lg font-bold text-white">My Temporal Passes</h2>
                <p className="font-mono text-[10px] text-slate-400">
                  {bookings.length} saved locally in browser
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Close passes drawer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {bookings.length === 0 ? (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 p-8 text-center">
                <Ticket className="mb-3 h-10 w-10 text-slate-600" />
                <p className="text-sm font-medium text-slate-300">No expeditions booked yet.</p>
                <p className="mt-1 text-xs text-slate-500">
                  Explore the timeline and issue your first digital boarding pass.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div
                    key={b.reference}
                    className="rounded-xl border border-emerald-400/25 bg-[#040c0a]/75 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${
                            b.status.includes('STANDBY')
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {b.status}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold text-white">
                          {b.destinationName}
                        </h3>
                        <div className="font-mono text-[11px] text-emerald-300">{b.reference}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDelete(b.reference)}
                        className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300"
                        title="Cancel booking"
                        aria-label={`Cancel ${b.reference}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-[#e5c67f]" />
                        {b.departureDate}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Scale className="h-3 w-3 text-emerald-300" />
                        {b.ballastKg} kg ballast
                      </div>
                      <div>Traveler: {b.travelerName}</div>
                      <div className="text-right font-semibold text-white">
                        ${b.totalUSD.toLocaleString()}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onCopy(b.reference)}
                      className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 py-1.5 font-mono text-[11px] font-medium text-emerald-200 hover:bg-emerald-500/20"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy Reference Code
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.aside>
      </div>
    </AnimatePresence>
  );
}
