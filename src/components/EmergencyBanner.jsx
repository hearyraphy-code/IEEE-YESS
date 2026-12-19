import React from 'react';
import { AlertTriangle, ArrowRight, ShieldAlert } from 'lucide-react';
import { EMERGENCY_INFO } from '../data/destinations';

export default function EmergencyBanner({ onOpenEmergency }) {
  return (
    <div
      role="alert"
      className="relative z-50 w-full overflow-hidden border-b border-rose-500/45 bg-[#1a0710]/95 backdrop-blur-xl emergency-stripe"
    >
      {/* Subtle sweeping beam */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-rose-600/15 via-transparent to-amber-500/10" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-start gap-2.5 sm:items-center">
          <span className="relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-400 sm:mt-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500/40" />
            <AlertTriangle className="relative h-3.5 w-3.5" />
          </span>
          <div className="text-xs leading-relaxed sm:text-[13px]">
            <span className="mr-2 inline-flex items-center gap-1 rounded border border-rose-400/50 bg-rose-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-rose-200 uppercase">
              <ShieldAlert className="h-3 w-3" />
              Temporal Emergency
            </span>
            <span className="font-semibold text-rose-100">
              {EMERGENCY_INFO.shortHeadline}
            </span>{' '}
            <span className="hidden text-rose-200/80 md:inline">
              Aperture damping shutters engaged. Transit suspended until thermal stabilization.
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenEmergency}
          className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-rose-400/60 bg-rose-500/25 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wide text-rose-50 uppercase transition-all hover:border-rose-300 hover:bg-rose-500/40 hover:shadow-[0_0_20px_rgba(255,51,85,0.4)]"
        >
          View Alert &amp; Reroute Options
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}
