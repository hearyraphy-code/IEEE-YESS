import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Ticket, Orbit, Sparkles, Clock } from 'lucide-react';

const NAV_LINKS = [
  { href: '#destinations', label: 'Timeline' },
  { href: '#science', label: 'Physics Lab' },
  { href: '#technology', label: 'ChronoCore' },
  { href: '#safety', label: 'Safety' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({
  bookingCount,
  bgIntensity,
  onCycleBg,
  onOpenBookings,
  onOpenPrimaryBooking,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-emerald-400/18 bg-[#040a08]/88 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl'
          : 'border-b border-[#d4af63]/12 bg-[#040a08]/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#d4af63]/45 bg-gradient-to-br from-emerald-500/25 via-[#071612] to-[#d4af63]/18 shadow-[0_0_20px_rgba(16,185,129,0.22)] transition-transform group-hover:scale-105">
            <Orbit className="h-5 w-5 text-emerald-300 transition-transform duration-700 group-hover:rotate-180" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#d4af63] shadow-[0_0_8px_#d4af63]" />
          </div>
          <div className="leading-none">
            <div className="font-display text-base font-bold tracking-[0.18em] text-white sm:text-lg">
              CHRONO<span className="text-emerald-300">VERSE</span>
            </div>
            <div className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-[#c9b07a] uppercase">
              Beyond Time · T₀:2026
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-emerald-500/10 hover:text-emerald-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onCycleBg}
            title="Cycle background clock & Time-Stone glow intensity"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#d4af63]/30 bg-[#071612]/75 px-2.5 py-2 font-mono text-[10px] font-semibold tracking-wider text-[#e5c67f] uppercase transition-all hover:border-emerald-400/50 hover:text-emerald-200"
          >
            <Clock className="h-3.5 w-3.5 text-emerald-300" />
            {bgIntensity}
          </button>

          <button
            type="button"
            onClick={onOpenBookings}
            className="relative inline-flex cursor-pointer items-center gap-2 rounded-lg border border-emerald-400/25 bg-[#071612]/80 px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition-all hover:border-emerald-400/55 hover:text-emerald-200"
          >
            <Ticket className="h-3.5 w-3.5 text-emerald-300" />
            My Passes
            {bookingCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-400/20 px-1.5 font-mono text-[10px] font-bold text-emerald-300">
                {bookingCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onOpenPrimaryBooking}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-400 via-teal-400 to-[#d4af63] px-4 py-2 text-xs font-bold tracking-wide text-[#040908] uppercase shadow-[0_0_24px_rgba(16,185,129,0.28)] transition-all hover:brightness-110 hover:shadow-[0_0_28px_rgba(16,185,129,0.45)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Book Transit
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onCycleBg}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#d4af63]/30 bg-[#071612]/80 p-2 text-[#e5c67f]"
            aria-label="Cycle background clock intensity"
          >
            <Clock className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenBookings}
            className="relative inline-flex cursor-pointer items-center justify-center rounded-lg border border-emerald-400/25 bg-[#071612]/80 p-2 text-emerald-300"
            aria-label="Open saved boarding passes"
          >
            <Ticket className="h-4 w-4" />
            {bookingCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[9px] font-bold text-[#040908]">
                {bookingCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-emerald-400/25 bg-[#071612]/80 p-2 text-slate-200"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-emerald-400/15 bg-[#050d0a]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPrimaryBooking();
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-[#d4af63] px-4 py-2.5 text-xs font-bold tracking-wider text-[#040908] uppercase"
              >
                <Sparkles className="h-4 w-4" />
                Book Temporal Transit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
