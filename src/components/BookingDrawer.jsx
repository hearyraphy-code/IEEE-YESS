import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Copy,
  Printer,
  Scale,
  AlertTriangle,
  Lock,
  Sparkles,
  Ticket,
  Calendar,
  Zap,
  ShieldCheck,
} from 'lucide-react';

function addDaysISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function generateReference(dest) {
  const yearTag = dest.sortYear > 0 ? dest.sortYear : 'T0';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `CHRONO-${yearTag}-${suffix}`;
}

export default function BookingDrawer({
  isOpen,
  destinations,
  initialDestinationId,
  initialDateOffsetDays = 7,
  discountPercent = 0,
  isStandbyMode = false,
  onClose,
  onBookingCreated,
  onCopyToast,
}) {
  const [selectedId, setSelectedId] = useState(initialDestinationId || 'kyoto-2026');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [weightKg, setWeightKg] = useState('72');
  const [travelers, setTravelers] = useState(1);
  const [departureDate, setDepartureDate] = useState(addDaysISO(initialDateOffsetDays));
  const [departureSlot, setDepartureSlot] = useState('09:00 UTC (Low Flux)');
  const [transitClass, setTransitClass] = useState('Human Wormhole Transit');
  const [durationOption, setDurationOption] = useState('Standard Expedition');
  const [specialRequests, setSpecialRequests] = useState('');
  const [acceptRules, setAcceptRules] = useState(false);
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);
  const [isStabilizing, setIsStabilizing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedId(initialDestinationId || 'kyoto-2026');
      setDepartureDate(addDaysISO(initialDateOffsetDays));
      setErrors({});
      setConfirmation(null);
      setIsStabilizing(false);
      setAcceptRules(false);
    }
  }, [isOpen, initialDestinationId, initialDateOffsetDays]);

  const destination = useMemo(
    () => destinations.find((d) => d.id === selectedId) || destinations[0],
    [destinations, selectedId]
  );

  const isUnavailable = destination?.status === 'unavailable';
  const isEmergencyBlocked = destination?.status === 'emergency' && !isStandbyMode;

  const parsedWeight = Number(weightKg) || 0;
  const totalBallastKg = Math.max(
    0,
    Math.round(
      (transitClass === 'Data Pulse / Drone Recon' ? 4.5 : parsedWeight) * Number(travelers || 1)
    )
  );

  const classMultiplier = transitClass === 'Data Pulse / Drone Recon' ? 0.35 : 1;
  const durationMultiplier = durationOption === 'Extended Deep-Dive' ? 1.35 : 1;
  const subtotalUSD = Math.round(
    (destination?.basePriceUSD || 0) * travelers * classMultiplier * durationMultiplier
  );
  const appliedDiscount = discountPercent > 0 && !isStandbyMode ? discountPercent : 0;
  const finalTotalUSD = Math.round(subtotalUSD * (1 - appliedDiscount / 100));

  const validate = () => {
    const next = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Enter the primary traveler’s full legal name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address for boarding pass transmission.';
    }
    if (transitClass === 'Human Wormhole Transit') {
      if (Number.isNaN(parsedWeight) || parsedWeight < 20 || parsedWeight > 300) {
        next.weightKg = 'Enter a realistic mass between 20 kg and 300 kg for ballast balance.';
      }
    }
    if (travelers < 1 || travelers > 8) {
      next.travelers = 'Traveler count must be between 1 and 8.';
    }
    const today = new Date().toISOString().split('T')[0];
    if (!departureDate || departureDate < today) {
      next.departureDate = 'Select a valid future departure window.';
    }
    if (isUnavailable) {
      next.destination = 'This corridor is locked (Pre-T₀ Epoch Lock) and cannot be booked.';
    }
    if (isEmergencyBlocked) {
      next.destination =
        'Neo-Tokyo (2089) is suspended due to an active emergency. Use Standby Reschedule or switch to Luna Base Tycho.';
    }
    if (!acceptRules) {
      next.acceptRules = 'You must agree to CHRONOVERSE temporal regulations before launch.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsStabilizing(true);
    setTimeout(() => {
      const record = {
        reference: generateReference(destination),
        createdAt: new Date().toISOString(),
        status: isStandbyMode && destination.status === 'emergency' ? 'STANDBY HOLD (+30D)' : 'CONFIRMED',
        travelerName: fullName.trim(),
        email: email.trim(),
        destinationId: destination.id,
        destinationName: destination.name,
        period: destination.period,
        coordsFrame: destination.coords.frame,
        departureDate,
        departureSlot,
        transitClass,
        durationOption,
        travelers: Number(travelers),
        weightKg: transitClass === 'Data Pulse / Drone Recon' ? 4.5 : parsedWeight,
        ballastKg: totalBallastKg,
        discountApplied: appliedDiscount,
        totalUSD: finalTotalUSD,
        specialRequests: specialRequests.trim(),
      };
      setIsStabilizing(false);
      setConfirmation(record);
      onBookingCreated(record);
    }, 850);
  };

  const copyRef = async (ref) => {
    try {
      await navigator.clipboard.writeText(ref);
      onCopyToast(`Reference ${ref} copied to clipboard.`);
    } catch {
      onCopyToast(`Reference ready: ${ref}`);
    }
  };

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
          role="dialog"
          aria-modal="true"
          aria-label="Temporal Booking Console"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          className="glass-panel-strong relative z-10 flex h-full w-full max-w-xl flex-col border-l border-emerald-400/30 shadow-2xl"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                <Ticket className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.22em] text-emerald-300 uppercase">
                  Temporal Booking Engine
                </div>
                <h2 className="font-display text-lg font-bold text-white">
                  {confirmation ? 'Digital Boarding Pass Issued' : 'Configure Your Transit'}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Close booking drawer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6">
            {isStabilizing ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <div className="relative h-24 w-24">
                  <div className="absolute inset-0 animate-spin rounded-full border-2 border-emerald-400/30 border-t-emerald-400" />
                  <div
                    className="absolute inset-3 animate-spin rounded-full border-2 border-[#d4af63]/30 border-b-[#d4af63]"
                    style={{ animationDirection: 'reverse', animationDuration: '1.1s' }}
                  />
                  <Sparkles className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-emerald-300" />
                </div>
                <div className="mt-6 font-mono text-xs font-semibold tracking-widest text-emerald-300 uppercase">
                  Computing 4D Geodesic Coordinates...
                </div>
                <p className="mt-2 max-w-xs text-xs text-slate-400">
                  Verifying Mouth B equilibrium, scheduling {totalBallastKg} kg inert ballast, and
                  minting your temporal reference seal.
                </p>
              </div>
            ) : confirmation ? (
              /* Digital Boarding Pass Confirmation View */
              <div className="space-y-5">
                <div className="flex items-center gap-3 rounded-xl border border-emerald-400/40 bg-emerald-500/12 p-4">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-300" />
                  <div>
                    <div className="font-mono text-xs font-bold text-emerald-200 uppercase">
                      {confirmation.status === 'CONFIRMED'
                        ? 'Transit Confirmed & Ballast Scheduled'
                        : 'Priority Standby Window Reserved'}
                    </div>
                    <p className="text-xs text-emerald-100/80">
                      Boarding credentials saved locally under “My Passes”.
                    </p>
                  </div>
                </div>

                {/* Printable Boarding Pass Card */}
                <div
                  id="boarding-pass-print"
                  className="relative overflow-hidden rounded-2xl border border-emerald-400/45 bg-gradient-to-br from-[#081c17] via-[#05110e] to-[#11160c] p-5 shadow-[0_0_40px_rgba(16,185,129,0.14)]"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-dashed border-white/15 pb-4">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.22em] text-emerald-300 uppercase">
                        CHRONOVERSE · Boarding Pass
                      </div>
                      <h3 className="mt-1 font-display text-2xl font-bold text-white">
                        {confirmation.destinationName}
                      </h3>
                      <div className="font-mono text-xs text-[#e5c67f]">{confirmation.period}</div>
                    </div>

                    {/* Stylized SVG Temporal QR Seal */}
                    <svg
                      viewBox="0 0 64 64"
                      className="h-16 w-16 shrink-0 rounded-lg border border-emerald-400/35 bg-[#040c0a]/90 p-1.5"
                      aria-hidden="true"
                    >
                      <rect x="4" y="4" width="18" height="18" rx="2" fill="none" stroke="#34d399" strokeWidth="2.5" />
                      <rect x="9" y="9" width="8" height="8" fill="#34d399" />
                      <rect x="42" y="4" width="18" height="18" rx="2" fill="none" stroke="#d4af63" strokeWidth="2.5" />
                      <rect x="47" y="9" width="8" height="8" fill="#d4af63" />
                      <rect x="4" y="42" width="18" height="18" rx="2" fill="none" stroke="#34d399" strokeWidth="2.5" />
                      <rect x="9" y="47" width="8" height="8" fill="#34d399" />
                      <circle cx="42" cy="42" r="9" fill="none" stroke="#e5c67f" strokeWidth="2" />
                      <circle cx="42" cy="42" r="3" fill="#e5c67f" />
                      <rect x="28" y="8" width="6" height="6" fill="#e2e8f0" />
                      <rect x="28" y="20" width="6" height="14" fill="#34d399" />
                      <rect x="8" y="28" width="12" height="6" fill="#d4af63" />
                    </svg>
                  </div>

                  {/* Reference Code */}
                  <div className="my-4 flex items-center justify-between rounded-xl border border-emerald-400/30 bg-[#040c0a]/80 px-4 py-3">
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.2em] text-slate-400 uppercase">
                        Unique Reference Number
                      </div>
                      <div className="font-mono text-lg font-bold tracking-wider text-emerald-300">
                        {confirmation.reference}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyRef(confirmation.reference)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/30"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </button>
                  </div>

                  {/* Ticket Data Grid */}
                  <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">Traveler</div>
                      <div className="mt-0.5 font-semibold text-white">
                        {confirmation.travelerName}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">Status</div>
                      <div className="mt-0.5 font-semibold text-emerald-300">
                        {confirmation.status}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">Departure Window</div>
                      <div className="mt-0.5 text-slate-100">{confirmation.departureDate}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">Travelers</div>
                      <div className="mt-0.5 text-slate-100">
                        {confirmation.travelers} ({confirmation.transitClass.split(' ')[0]})
                      </div>
                    </div>
                    <div className="col-span-2 rounded-lg border border-[#d4af63]/30 bg-[#d4af63]/10 p-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#edd49a] uppercase">
                        <Scale className="h-3.5 w-3.5" /> Ballast Counterweight Requirement
                      </div>
                      <div className="mt-1 text-xs text-slate-100">
                        <strong>{confirmation.ballastKg} kg</strong> inert H₂O ballast scheduled at{' '}
                        {confirmation.coordsFrame}.
                      </div>
                    </div>
                    <div className="col-span-2 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="text-[10px] text-slate-400 uppercase">
                        Total Fare {confirmation.discountApplied > 0 ? `(${confirmation.discountApplied}% off)` : ''}
                      </span>
                      <span className="font-display text-xl font-bold text-white">
                        ${confirmation.totalUSD.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Instructions */}
                <div className="rounded-xl border border-white/10 bg-[#040c0a]/60 p-4 text-xs leading-relaxed text-slate-300">
                  <div className="mb-1.5 font-mono text-[10px] font-bold text-emerald-300 uppercase">
                    Pre-Departure Instructions
                  </div>
                  Arrive at Pavilion T₀-Kyoto 90 minutes before departure for microbiome scrubbing,
                  Quantum Chronometer pairing, and final mass verification. Keep your Return Anchor
                  tether powered throughout the expedition.
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-400/22 bg-[#081713] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-emerald-400/50 hover:text-white"
                  >
                    <Printer className="h-4 w-4" />
                    Print Pass
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-[#d4af63] px-4 py-2.5 text-xs font-bold text-[#040908] hover:brightness-110"
                  >
                    <Sparkles className="h-4 w-4" />
                    Book Another Transit
                  </button>
                </div>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {appliedDiscount > 0 && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/12 px-3.5 py-2.5 font-mono text-[11px] font-semibold text-emerald-200">
                    <Sparkles className="h-4 w-4 shrink-0" />
                    {appliedDiscount}% Emergency Reroute Stability Discount Applied!
                  </div>
                )}

                {isStandbyMode && destination.status === 'emergency' && (
                  <div className="flex items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/12 px-3.5 py-2.5 font-mono text-[11px] text-amber-200">
                    <Calendar className="h-4 w-4 shrink-0" />
                    Standby Hold Mode: Rescheduled +30 days post Mouth B stabilization.
                  </div>
                )}

                {/* Destination Selector */}
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                    Target Corridor
                  </label>
                  <select
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400/70 focus:outline-none"
                  >
                    {destinations.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.period})
                        {d.status === 'unavailable'
                          ? ' — [UNAVAILABLE: PRE-T₀ LOCK]'
                          : d.status === 'emergency'
                          ? isStandbyMode
                            ? ' — [STANDBY HOLD]'
                            : ' — [EMERGENCY SUSPENDED]'
                          : ` — $${d.basePriceUSD.toLocaleString()}`}
                      </option>
                    ))}
                  </select>
                  {isUnavailable && (
                    <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
                      <Lock className="h-3.5 w-3.5" />
                      Ancient Egypt (2500 BCE) is locked by Pre-T₀ boundary conditions.
                    </p>
                  )}
                  {isEmergencyBlocked && (
                    <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Corridor suspended due to Hawking feedback spike.
                    </p>
                  )}
                  {errors.destination && (
                    <p className="mt-1 text-xs text-rose-400">{errors.destination}</p>
                  )}
                </div>

                {/* Name & Email */}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Maya Lin"
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400/70 focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[11px] text-rose-400">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="maya@chronoverse.org"
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400/70 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Transit Class */}
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                    Transit Class
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Human Wormhole Transit', 'Data Pulse / Drone Recon'].map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setTransitClass(cls)}
                        className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                          transitClass === cls
                            ? 'border-emerald-400 bg-emerald-400/15 text-emerald-100'
                            : 'border-emerald-400/22 bg-[#040c0a]/70 text-slate-400 hover:border-[#d4af63]/45'
                        }`}
                      >
                        <div className="font-semibold text-white">
                          {cls.split(' ')[0]} {cls.split(' ')[1]}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                          {cls === 'Data Pulse / Drone Recon' ? '35% fare · 4.5 kg' : 'Full immersion'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mass & Travelers */}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Passenger Weight (kg) *
                    </label>
                    <input
                      type="number"
                      min="20"
                      max="300"
                      disabled={transitClass === 'Data Pulse / Drone Recon'}
                      value={transitClass === 'Data Pulse / Drone Recon' ? '4.5' : weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2.5 font-mono text-sm text-white focus:border-emerald-400/70 focus:outline-none disabled:opacity-50"
                    />
                    {errors.weightKg && (
                      <p className="mt-1 text-[11px] text-rose-400">{errors.weightKg}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Number of Travelers *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="8"
                      value={travelers}
                      onChange={(e) => setTravelers(Math.max(1, Math.min(8, Number(e.target.value) || 1)))}
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2.5 font-mono text-sm text-white focus:border-emerald-400/70 focus:outline-none"
                    />
                    {errors.travelers && (
                      <p className="mt-1 text-[11px] text-rose-400">{errors.travelers}</p>
                    )}
                  </div>
                </div>

                {/* Live Mass-Balance Counterweight Telemetry */}
                <div className="rounded-xl border border-[#d4af63]/35 bg-[#d4af63]/10 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#edd49a] uppercase">
                      <Scale className="h-3.5 w-3.5" />
                      Real-Time Mass-Balance Ballast
                    </div>
                    <span className="font-mono text-sm font-bold text-emerald-300">
                      {totalBallastKg} kg H₂O
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>Required at Mouth B for gravitational equilibrium</span>
                    <span className="flex items-center gap-1 text-amber-300">
                      <Zap className="h-3 w-3" />
                      {(destination.exoticEnergyGJ * travelers * classMultiplier).toFixed(1)} GJ
                    </span>
                  </div>
                </div>

                {/* Date, Slot, Duration */}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Departure Date *
                    </label>
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2.5 font-mono text-xs text-white focus:border-emerald-400/70 focus:outline-none"
                    />
                    {errors.departureDate && (
                      <p className="mt-1 text-[11px] text-rose-400">{errors.departureDate}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Departure Window
                    </label>
                    <select
                      value={departureSlot}
                      onChange={(e) => setDepartureSlot(e.target.value)}
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3 py-2.5 font-mono text-xs text-white focus:border-emerald-400/70 focus:outline-none"
                    >
                      <option>09:00 UTC (Low Flux)</option>
                      <option>15:30 UTC (Standard)</option>
                      <option>22:00 UTC (Peak Damping)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                    Expedition Duration
                  </label>
                  <select
                    value={durationOption}
                    onChange={(e) => setDurationOption(e.target.value)}
                    className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2.5 text-xs text-white focus:border-emerald-400/70 focus:outline-none"
                  >
                    <option>Standard Expedition ({destination.duration})</option>
                    <option>Extended Deep-Dive (+35% fare)</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Medical accommodations, historical attire sizing, language chip..."
                    className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/90 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-emerald-400/70 focus:outline-none"
                  />
                </div>

                {/* Rules Agreement */}
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/10 bg-[#040c0a]/60 p-3 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={acceptRules}
                    onChange={(e) => setAcceptRules(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-emerald-400"
                  />
                  <span>
                    I agree to all <strong className="text-white">CHRONOVERSE</strong> temporal
                    regulations, quarantine rules, and mass-balance luggage limits.
                  </span>
                </label>
                {errors.acceptRules && (
                  <p className="text-[11px] text-rose-400">{errors.acceptRules}</p>
                )}

                {/* Fare Summary & Submit */}
                <div className="border-t border-white/10 pt-4">
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="font-mono text-xs text-slate-400 uppercase">
                      Estimated Transit Total
                    </span>
                    <div className="text-right">
                      {appliedDiscount > 0 && (
                        <span className="mr-2 font-mono text-xs text-slate-500 line-through">
                          ${subtotalUSD.toLocaleString()}
                        </span>
                      )}
                      <span className="font-display text-2xl font-bold text-white">
                        ${finalTotalUSD.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isUnavailable || isEmergencyBlocked}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold tracking-wide transition-all ${
                      isUnavailable || isEmergencyBlocked
                        ? 'cursor-not-allowed border border-emerald-400/22 bg-[#0d221c]/60 text-slate-500'
                        : 'cursor-pointer bg-gradient-to-r from-emerald-400 via-teal-400 to-[#d4af63] text-[#040908] shadow-[0_0_28px_rgba(16,185,129,0.3)] hover:brightness-110'
                    }`}
                  >
                    <ShieldCheck className="h-4 w-4" />
                    {isStandbyMode && destination.status === 'emergency'
                      ? 'Confirm Standby Hold (+30 Days)'
                      : 'Issue Temporal Boarding Pass'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.aside>
      </div>
    </AnimatePresence>
  );
}
