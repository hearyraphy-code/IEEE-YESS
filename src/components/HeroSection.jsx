import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Activity,
  ChevronDown,
  Atom,
  ShieldCheck,
  Radio,
  Scale,
} from 'lucide-react';
import { AGENCY_STATS } from '../data/destinations';

const ROMAN_NUMERALS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

function InteractiveTimeStonePortal({ pulseCount, now }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ x: -dy * 12, y: dx * 12 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  // Live sweeping chronograph angles derived from current clock
  const secAngle = (now.getSeconds() + now.getMilliseconds() / 1000) * 6;
  const minAngle = (now.getMinutes() + now.getSeconds() / 60) * 6;
  const hrAngle = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className="relative mx-auto flex aspect-square w-full max-w-[445px] items-center justify-center select-none"
      style={{ perspective: '950px' }}
    >
      {/* Layered soft Time-Stone emerald + warm brass aura */}
      <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.28)_0%,rgba(212,175,99,0.12)_45%,rgba(4,9,8,0)_74%)] blur-2xl" />

      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="relative flex h-full w-full items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <svg viewBox="0 0 420 420" className="h-full w-full drop-shadow-[0_0_45px_rgba(16,185,129,0.26)]">
          <defs>
            <radialGradient id="timeStoneGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.95" />
              <stop offset="28%" stopColor="#10b981" stopOpacity="0.82" />
              <stop offset="56%" stopColor="#065f46" stopOpacity="0.55" />
              <stop offset="82%" stopColor="#040908" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#040908" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="brassRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e5c67f" />
              <stop offset="50%" stopColor="#b08941" />
              <stop offset="100%" stopColor="#e5c67f" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="emeraldRing" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#d4af63" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Outer Brass Calibration Ring */}
          <circle
            cx="210"
            cy="210"
            r="196"
            fill="none"
            stroke="url(#brassRing)"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />

          {/* 60 Chronograph Degree / Second Ticks */}
          <g>
            {Array.from({ length: 60 }).map((_, i) => {
              const angle = i * 6;
              const isMajor = i % 5 === 0;
              return (
                <line
                  key={i}
                  x1="210"
                  y1={isMajor ? '16' : '22'}
                  x2="210"
                  y2={isMajor ? '32' : '28'}
                  stroke={isMajor ? '#d4af63' : 'rgba(52,211,153,0.42)'}
                  strokeWidth={isMajor ? '2' : '1'}
                  transform={`rotate(${angle} 210 210)`}
                />
              );
            })}
          </g>

          {/* Slowly rotating Roman Numeral Ancient Dial Ring */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 120, ease: 'linear' }}
            style={{ transformOrigin: '210px 210px' }}
          >
            {ROMAN_NUMERALS.map((num, i) => {
              const angleRad = (i * 30 - 90) * (Math.PI / 180);
              const nr = 160;
              const nx = 210 + Math.cos(angleRad) * nr;
              const ny = 210 + Math.sin(angleRad) * nr;
              return (
                <text
                  key={num}
                  x={nx}
                  y={ny}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={i % 3 === 0 ? '#e5c67f' : '#6ee7b7'}
                  fillOpacity={i % 3 === 0 ? '0.92' : '0.68'}
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="Cinzel, Georgia, serif"
                  transform={`rotate(${i * 30} ${nx} ${ny})`}
                >
                  {num}
                </text>
              );
            })}
          </motion.g>

          {/* Counter-rotating Digital Hex/Astrolabe Mandate Ring */}
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 38, ease: 'linear' }}
            style={{ transformOrigin: '210px 210px' }}
          >
            <circle
              cx="210"
              cy="210"
              r="134"
              fill="none"
              stroke="url(#emeraldRing)"
              strokeWidth="1.6"
              strokeDasharray="16 8 4 8"
            />
            <polygon
              points="210,82 321,146 321,274 210,338 99,274 99,146"
              fill="none"
              stroke="rgba(52,211,153,0.42)"
              strokeWidth="1.2"
            />
          </motion.g>

          {/* Counter-rotating Inner Brass Square / Astrolabe Geometry */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 48, ease: 'linear' }}
            style={{ transformOrigin: '210px 210px' }}
          >
            <polygon
              points="210,98 308,210 210,322 112,210"
              fill="none"
              stroke="rgba(212,175,99,0.52)"
              strokeWidth="1.2"
            />
            <polygon
              points="132,132 288,132 288,288 132,288"
              fill="none"
              stroke="rgba(16,185,129,0.38)"
              strokeWidth="1.1"
            />
          </motion.g>

          {/* Time-Stone Luminous Faceted Core */}
          <circle cx="210" cy="210" r="108" fill="url(#timeStoneGlow)" />
          <motion.g
            animate={{ scale: [0.97, 1.03, 0.97] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            style={{ transformOrigin: '210px 210px' }}
          >
            {/* Outer faceted emerald gemstone */}
            <polygon
              points="210,152 246,188 246,232 210,268 174,232 174,188"
              fill="rgba(16,185,129,0.22)"
              stroke="#6ee7b7"
              strokeWidth="1.8"
            />
            {/* Inner brilliant facet */}
            <polygon
              points="210,168 232,195 232,225 210,252 188,225 188,195"
              fill="rgba(52,211,153,0.34)"
              stroke="#d1fae5"
              strokeWidth="1"
            />
          </motion.g>

          {/* Live Sweeping Chronograph Hands (synced to real current time!) */}
          {/* Hour Hand (Antique Brass) */}
          <g transform={`rotate(${hrAngle} 210 210)`}>
            <line
              x1="210"
              y1="226"
              x2="210"
              y2="128"
              stroke="#e5c67f"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>
          {/* Minute Hand (Pale Mint) */}
          <g transform={`rotate(${minAngle} 210 210)`}>
            <line
              x1="210"
              y1="230"
              x2="210"
              y2="98"
              stroke="#a7f3d0"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
          {/* Second Hand (Time-Stone Emerald) */}
          <g transform={`rotate(${secAngle} 210 210)`}>
            <line
              x1="210"
              y1="238"
              x2="210"
              y2="72"
              stroke="#34d399"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="210" cy="72" r="3" fill="#e5c67f" />
          </g>

          {/* Center Pivot Jewel */}
          <circle cx="210" cy="210" r="6" fill="#040908" stroke="#e5c67f" strokeWidth="2" />
          <circle cx="210" cy="210" r="2.2" fill="#34d399" />

          {/* Interactive Pulse Wave */}
          <motion.circle
            key={pulseCount}
            cx="210"
            cy="210"
            r="46"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.2"
            initial={{ r: 46, opacity: 0.95 }}
            animate={{ r: 196, opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>

        {/* Floating Dual-Era Telemetry Badges */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
          className="glass-panel absolute -left-2 top-12 hidden rounded-lg border-emerald-400/30 px-3 py-1.5 font-mono text-[10px] sm:block"
        >
          <div className="text-[#c9b07a]">FUTURE · DIGITAL</div>
          <div className="font-semibold text-emerald-300">
            {String(now.getHours()).padStart(2, '0')}:{String(now.getMinutes()).padStart(2, '0')}:
            {String(now.getSeconds()).padStart(2, '0')}.{Math.floor(now.getMilliseconds() / 100)}
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 5.4, ease: 'easeInOut' }}
          className="glass-panel absolute -right-2 bottom-16 hidden rounded-lg border-[#d4af63]/35 px-3 py-1.5 font-mono text-[10px] sm:block"
        >
          <div className="text-slate-400">ANCIENT · EPOCH</div>
          <div className="font-serif-clock font-semibold text-[#e5c67f]">MMXXVI · T₀ SYNC</div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function HeroSection({ onExplore, onOpenScience }) {
  const [now, setNow] = useState(new Date());
  const [briefOpen, setBriefOpen] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 100);
    return () => clearInterval(id);
  }, []);

  const formatEpochClock = (d) => {
    const pad = (n, l = 2) => String(n).padStart(l, '0');
    return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())} ${pad(
      d.getUTCHours()
    )}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}.${Math.floor(
      d.getUTCMilliseconds() / 100
    )}`;
  };

  return (
    <section id="top" className="relative z-10 overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-20">
      {/* Live Mission-Control Telemetry Strip */}
      <div className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border-emerald-400/20 px-4 py-2.5 font-mono text-[11px]">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-slate-400">ANCHOR EPOCH T₀:</span>
            <span className="font-semibold text-emerald-300">{formatEpochClock(now)} UTC</span>
          </div>

          <div className="flex items-center gap-2 text-slate-300">
            <Radio className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-slate-400">THROAT STATUS:</span>
            <span className="font-semibold text-emerald-200">Chronology Damping Active</span>
          </div>

          <div className="hidden items-center gap-2 text-slate-300 lg:flex">
            <Activity className="h-3.5 w-3.5 text-[#d4af63]" />
            <span className="text-slate-400">SPATIAL LOCK:</span>
            <span className="font-semibold text-[#e5c67f]">
              Earth Gravity Well Synced — Drift Compensated
            </span>
          </div>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af63]/40 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#e5c67f] uppercase"
            >
              <Atom className="h-3.5 w-3.5 text-emerald-300" />
              Fixed-Frame Wormhole Transit · Post-Epoch Certified
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[62px]"
            >
              TIME IS NO LONGER{' '}
              <span className="shimmer-text block sm:inline">A LIMIT.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              <span className="font-semibold text-white">CHRONOVERSE</span> —{' '}
              <em className="text-[#e5c67f]">Beyond Time. Beyond Imagination.</em> Explore the past.
              Experience the future. Discover the impossible through a fictional agency built around
              Einstein’s real relativistic physics, time dilation, and chronology-protection
              guardrails.
            </motion.p>

            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-4 border-l-2 border-emerald-400/65 pl-4 font-mono text-xs tracking-wide text-emerald-200/85 sm:text-[13px]"
            >
              “Yesterday is a destination. Tomorrow is an adventure. The universe is your timeline.”
            </motion.blockquote>

            {/* Primary CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-[#d4af63] px-6 py-3.5 text-sm font-bold tracking-wide text-[#040908] shadow-[0_0_32px_rgba(16,185,129,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(16,185,129,0.45)]"
              >
                <Compass className="h-4 w-4" />
                Explore Destinations
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenScience}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#d4af63]/35 bg-[#071612]/75 px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-emerald-400/60 hover:bg-[#0b221c]/85 hover:text-emerald-200"
              >
                <Atom className="h-4 w-4 text-[#d4af63]" />
                How Time Travel Works
              </button>

              <button
                type="button"
                onClick={() => setPulseCount((c) => c + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 px-4 py-3.5 font-mono text-xs font-medium text-emerald-200 transition-all hover:bg-emerald-500/22"
                title="Trigger Time-Stone aperture pulse"
              >
                Pulse Stone
              </button>
            </motion.div>

            {/* Expandable Interactive Physics Brief Drawer */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-7 max-w-2xl"
            >
              <button
                type="button"
                onClick={() => setBriefOpen((v) => !v)}
                className="glass-panel flex w-full cursor-pointer items-center justify-between rounded-xl border-emerald-400/18 px-4 py-3 text-left transition-colors hover:border-emerald-400/40"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  <span className="font-mono text-xs font-semibold tracking-wide text-slate-200 uppercase">
                    Hard Sci-Fi Transit Rules &amp; Physics Brief
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-emerald-300 transition-transform duration-300 ${
                    briefOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {briefOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden"
                  >
                    <div className="glass-panel mt-2 grid gap-3 rounded-xl border-emerald-400/20 p-4 sm:grid-cols-3">
                      <div className="rounded-lg bg-[#040a08]/70 p-3">
                        <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#e5c67f] uppercase">
                          <Scale className="h-3 w-3" />
                          Pre-T₀ Epoch Lock
                        </div>
                        <p className="text-xs leading-relaxed text-slate-300">
                          Traversable wormholes cannot jump earlier than receiving Mouth B’s
                          opening (T₀: 2026 CE) without violating boundary conditions.
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#040a08]/70 p-3">
                        <div className="mb-1 font-mono text-[10px] font-bold text-emerald-300 uppercase">
                          1:1 Mass Balance
                        </div>
                        <p className="text-xs leading-relaxed text-slate-300">
                          Every kilogram sent forward or back requires equal inert H₂O ballast
                          counterweight at Mouth B to preserve gravitational equilibrium.
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#040a08]/70 p-3">
                        <div className="mb-1 font-mono text-[10px] font-bold text-teal-300 uppercase">
                          Exotic Aperture Limit
                        </div>
                        <p className="text-xs leading-relaxed text-slate-300">
                          Negative-energy Casimir throats remain strictly limited; Hawking feedback
                          spikes auto-shut damping shutters (see active alert).
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Time-Stone Chronograph Portal Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <InteractiveTimeStonePortal pulseCount={pulseCount} now={now} />
          </motion.div>
        </div>

        {/* Agency Statistics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          className="mt-12 grid grid-cols-2 gap-3.5 lg:grid-cols-4"
        >
          {AGENCY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel group relative overflow-hidden rounded-xl p-4 transition-all hover:border-[#d4af63]/40"
            >
              <div className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                {stat.label}
              </div>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </span>
                <span className="font-mono text-xs text-emerald-300">{stat.suffix}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] text-[#c9b07a]">{stat.note}</div>
              <div className="pointer-events-none absolute -right-6 -bottom-6 h-16 w-16 rounded-full bg-emerald-400/10 blur-xl transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
