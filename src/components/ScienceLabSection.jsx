import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Gauge,
  Cpu,
  GitBranch,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  FlaskConical,
} from 'lucide-react';
import {
  SCIENCE_CATEGORIES,
  STATUS_STYLES,
  SCIENCE_CONCEPTS,
  PARADOXES,
  CHRONOCORE_COMPONENTS,
  JUMP_SEQUENCE,
} from '../data/science';

const GRAVITY_PRESETS = [
  { id: 'earth', label: 'Earth Surface', factor: 1.0, note: 'Baseline (1.000×)', desc: 'Reference sea-level atomic clock' },
  { id: 'gps', label: 'GPS Orbit', factor: 0.99999999947, note: '+45.7 µs/day faster', desc: 'Weaker potential — net +38 µs/day w/ velocity' },
  { id: 'whitedwarf', label: 'White Dwarf', factor: 1.0003, note: '1.0003× slower', desc: 'Strong compact gravitational potential' },
  { id: 'neutron', label: 'Neutron Star', factor: 1.24, note: '1.24× slower', desc: 'Surface escape speed ~0.59c' },
  { id: 'ergosphere', label: 'Kerr Ergosphere', factor: 3.16, note: '3.16× slower', desc: 'Event Horizon Outpost extreme dilation well' },
];

export default function ScienceLabSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [velocityPercent, setVelocityPercent] = useState(86.6); // 0.866c => gamma ~ 2.0
  const [gravPresetId, setGravPresetId] = useState('earth');
  const [selectedComponent, setSelectedComponent] = useState(CHRONOCORE_COMPONENTS[0]);
  const [activeStep, setActiveStep] = useState(0);

  const beta = velocityPercent / 100;
  const gammaVelocity = useMemo(() => {
    const safeBeta = Math.min(0.9995, Math.max(0, beta));
    return 1 / Math.sqrt(1 - safeBeta * safeBeta);
  }, [beta]);

  const gravPreset = GRAVITY_PRESETS.find((g) => g.id === gravPresetId) || GRAVITY_PRESETS[0];
  const combinedFactor = gammaVelocity * gravPreset.factor;

  const filteredConcepts = useMemo(() => {
    if (activeCategory === 'all') return SCIENCE_CONCEPTS;
    return SCIENCE_CONCEPTS.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  // Light cone worldline tilt angle (0 deg vertical => ~44 deg near light speed)
  const worldlineTiltX = Math.min(72, beta * 72);

  return (
    <>
      {/* Science Lab Section */}
      <section id="science" className="relative z-10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 max-w-3xl">
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-[#e5c67f] uppercase">
              <FlaskConical className="h-3.5 w-3.5" />
              Real Physics Meets Hard Sci-Fi
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The Science of{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-[#e5c67f] to-emerald-200 bg-clip-text text-transparent">
                Time Travel
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Forward time travel is already proven physics; backward time travel is a mathematical
              loophole inside Einstein’s equations that collides with fierce quantum and
              thermodynamic guardrails. Every concept below is explicitly tagged by scientific
              reality.
            </p>
          </div>

          {/* Interactive Relativity & Time Dilation Simulator */}
          <div className="glass-panel mb-12 overflow-hidden rounded-3xl border border-emerald-400/25 p-6 lg:p-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                  <Gauge className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      Interactive Time Dilation Simulator
                    </h3>
                    <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300 uppercase">
                      ESTABLISHED
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-slate-400">
                    Adjust relative velocity &amp; gravitational potential to compute elapsed Earth
                    time per 1.0 year onboard.
                  </p>
                </div>
              </div>
              <div className="rounded-lg border border-emerald-400/30 bg-[#040c0a]/80 px-3 py-1.5 font-mono text-xs text-emerald-300">
                γ = 1 / √(1 − v²/c²)
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Controls */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <div className="mb-2 flex items-center justify-between font-mono text-xs">
                    <span className="text-slate-300">
                      Ship Velocity (<span className="text-emerald-300">v / c</span>)
                    </span>
                    <span className="text-lg font-bold text-emerald-300">
                      {(beta).toFixed(3)}c{' '}
                      <span className="text-xs font-normal text-slate-400">
                        ({Math.round(beta * 299792).toLocaleString()} km/s)
                      </span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="99.9"
                    step="0.1"
                    value={velocityPercent}
                    onChange={(e) => setVelocityPercent(Number(e.target.value))}
                    className="chrono-slider w-full"
                    aria-label="Relative velocity as percentage of light speed"
                  />
                  <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>0.00c (Rest)</span>
                    <span>0.50c</span>
                    <span>0.866c (γ≈2)</span>
                    <span>0.999c (Extreme)</span>
                  </div>
                </div>

                {/* Gravitational Potential Presets */}
                <div>
                  <div className="mb-2.5 font-mono text-xs text-slate-300">
                    Gravitational Potential Well
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {GRAVITY_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setGravPresetId(p.id)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-left transition-all ${
                          gravPresetId === p.id
                            ? 'border-[#d4af63] bg-[#d4af63]/20 text-white shadow-[0_0_16px_rgba(212,175,99,0.25)]'
                            : 'border-emerald-400/22 bg-[#040c0a]/70 text-slate-400 hover:border-[#d4af63]/45 hover:text-slate-200'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-semibold">{p.label}</div>
                        <div className="font-mono text-[9px] text-[#e5c67f]">{p.note}</div>
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-slate-400">{gravPreset.desc}</p>
                </div>

                {/* Readout Cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-white/10 bg-[#040c0a]/80 p-3.5">
                    <div className="font-mono text-[10px] text-slate-400 uppercase">Lorentz γ</div>
                    <div className="mt-1 font-display text-2xl font-bold text-emerald-300">
                      {gammaVelocity.toFixed(2)}×
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#040c0a]/80 p-3.5">
                    <div className="font-mono text-[10px] text-slate-400 uppercase">
                      Traveler Clock
                    </div>
                    <div className="mt-1 font-display text-2xl font-bold text-white">1.00 yr</div>
                  </div>
                  <div className="rounded-xl border border-[#d4af63]/35 bg-[#d4af63]/12 p-3.5">
                    <div className="font-mono text-[10px] text-[#edd49a] uppercase">
                      Earth Elapsed
                    </div>
                    <div className="mt-1 font-display text-2xl font-bold text-amber-300">
                      {combinedFactor >= 100
                        ? combinedFactor.toFixed(0)
                        : combinedFactor.toFixed(2)}{' '}
                      yr
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Live SVG Light Cone & Twin Worldline Visualization */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#040c0a]/85 p-4 lg:col-span-5">
                <div className="mb-2 flex w-full items-center justify-between font-mono text-[10px] text-slate-400 uppercase">
                  <span>Minkowski Light Cone</span>
                  <span className="text-emerald-300">c = 45° limit</span>
                </div>
                <svg viewBox="0 0 260 200" className="w-full max-w-[290px]">
                  <defs>
                    <linearGradient id="coneFill" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#d4af63" stopOpacity="0.04" />
                    </linearGradient>
                  </defs>
                  {/* Axes */}
                  <line x1="20" y1="150" x2="240" y2="150" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
                  <line x1="130" y1="14" x2="130" y2="188" stroke="rgba(148,163,184,0.35)" strokeWidth="1" strokeDasharray="3 4" />
                  {/* Future Light Cone */}
                  <polygon points="130,150 40,60 220,60" fill="url(#coneFill)" />
                  <line x1="130" y1="150" x2="40" y2="60" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.7" />
                  <line x1="130" y1="150" x2="220" y2="60" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.7" />
                  <ellipse cx="130" cy="60" rx="90" ry="12" fill="none" stroke="#34d399" strokeWidth="1" strokeOpacity="0.45" />
                  {/* Earth Worldline (vertical) */}
                  <line x1="130" y1="150" x2="130" y2="26" stroke="#10e8a0" strokeWidth="2.2" />
                  <circle cx="130" cy="26" r="3.5" fill="#10e8a0" />
                  {/* Ship Worldline (tilted toward c) */}
                  <line
                    x1="130"
                    y1="150"
                    x2={130 + worldlineTiltX}
                    y2="66"
                    stroke="#e5c67f"
                    strokeWidth="2.5"
                  />
                  <circle cx={130 + worldlineTiltX} cy="66" r="4.5" fill="#e5c67f" />
                  {/* Labels */}
                  <text x="135" y="23" fill="#10e8a0" fontSize="9" fontFamily="JetBrains Mono">
                    Earth (t)
                  </text>
                  <text
                    x={Math.min(184, 134 + worldlineTiltX)}
                    y="80"
                    fill="#e5c67f"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    Ship (τ)
                  </text>
                  <text x="206" y="164" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">
                    Space (x)
                  </text>
                  <text x="42" y="50" fill="#34d399" fontSize="8.5" fontFamily="JetBrains Mono">
                    Future Light Cone
                  </text>
                  <text x="92" y="176" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">
                    Present Event (T₀)
                  </text>
                </svg>
                <div className="mt-2 text-center font-mono text-[10px] text-slate-400">
                  As velocity approaches light speed <strong className="text-emerald-300">c</strong>,
                  your worldline leans toward the cone edge and proper time slows dramatically.
                </div>
              </div>
            </div>
          </div>

          {/* 4-Tier Scientific Status Filter */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {SCIENCE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
                    active
                      ? 'border-emerald-400 bg-emerald-400/20 text-emerald-200'
                      : 'border-emerald-400/22 bg-[#081713]/60 text-slate-400 hover:border-[#d4af63]/45 hover:text-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Concept Cards Grid */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredConcepts.map((item) => {
              const st = STATUS_STYLES[item.category];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35 }}
                  className="glass-panel flex flex-col rounded-2xl p-5 transition-colors hover:border-emerald-400/35"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-400 uppercase">
                      {item.group}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider uppercase ${st.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${st.dotClass}`} />
                      {st.label}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.summary}</p>
                  <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                    {item.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[11px] text-slate-400">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4">
                    <div className="rounded-lg border border-white/10 bg-[#040c0a]/80 px-3 py-2 text-center font-mono text-[11px] text-emerald-200">
                      {item.formula}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Paradox Cards */}
          <div className="mt-14">
            <div className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-amber-300 uppercase">
              <GitBranch className="h-4 w-4" />
              Time Travel Paradoxes &amp; Agency Protocols
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PARADOXES.map((p) => (
                <div
                  key={p.name}
                  className="glass-panel rounded-2xl border-white/10 p-5 transition-all hover:border-amber-400/35"
                >
                  <h4 className="font-display text-base font-bold text-white">{p.name}</h4>
                  <p className="mt-1.5 text-xs italic text-emerald-200/85">“{p.question}”</p>
                  <p className="mt-3 text-[11px] leading-relaxed text-slate-400">{p.realScience}</p>
                  <div className="mt-3 rounded-lg border border-white/10 bg-[#040c0a]/75 p-2.5 text-[11px] text-slate-200">
                    <span className="mb-0.5 block font-mono text-[9px] font-bold text-amber-300 uppercase">
                      CHRONOVERSE Protocol
                    </span>
                    {p.protocol}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fictional ChronoCore Technology Section */}
      <section id="technology" className="relative z-10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-emerald-300 uppercase">
                <Cpu className="h-3.5 w-3.5" />
                Fictional Engineering System
              </div>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                ChronoCore Transportation System
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Explicitly fictional worldbuilding hardware engineered around real conservation
                laws, relativity, and Hawking chronology damping.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-[10px] font-bold text-emerald-200 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Status: Fictional Lore
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Interactive Component Selector */}
            <div className="space-y-2.5 lg:col-span-5">
              {CHRONOCORE_COMPONENTS.map((comp) => {
                const active = selectedComponent.id === comp.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => setSelectedComponent(comp)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                      active
                        ? 'glass-panel-strong border-emerald-400/60 text-white shadow-[0_0_24px_rgba(16,185,129,0.16)]'
                        : 'glass-panel border-white/10 text-slate-300 hover:border-emerald-400/30'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] text-emerald-300">{comp.code}</span>
                      <div className="font-display text-sm font-bold text-white">{comp.name}</div>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        active ? 'translate-x-1 text-emerald-300' : 'text-slate-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Selected Component Detail & Jump Sequence */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="glass-panel-strong rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-emerald-300">
                    {selectedComponent.code} · {selectedComponent.role}
                  </span>
                  <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-200 uppercase">
                    {selectedComponent.status}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {selectedComponent.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {selectedComponent.desc}
                </p>
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-[#040c0a]/80 px-4 py-3 font-mono text-xs text-emerald-300">
                  <Atom className="h-4 w-4 shrink-0 text-emerald-300" />
                  {selectedComponent.telemetry}
                </div>
              </div>

              {/* Interactive 9-Step Jump Sequence */}
              <div className="glass-panel rounded-2xl p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="font-mono text-xs font-bold tracking-widest text-[#e5c67f] uppercase">
                    9-Step Temporal Transit Sequence
                  </h4>
                  <span className="font-mono text-[10px] text-slate-400">
                    Click any stage to inspect
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-9">
                  {JUMP_SEQUENCE.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`cursor-pointer rounded-lg border py-2 text-center font-mono text-xs font-bold transition-all ${
                        activeStep === idx
                          ? 'border-emerald-400 bg-emerald-400/20 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.25)]'
                          : idx < activeStep
                          ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-white/10 bg-[#040c0a]/60 text-slate-400 hover:border-[#d4af63]/45'
                      }`}
                    >
                      {s.step}
                    </button>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#040c0a]/75 px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
                  <div>
                    <div className="font-display text-sm font-bold text-white">
                      Step {JUMP_SEQUENCE[activeStep].step}: {JUMP_SEQUENCE[activeStep].title}
                    </div>
                    <div className="text-xs text-slate-300">{JUMP_SEQUENCE[activeStep].detail}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
