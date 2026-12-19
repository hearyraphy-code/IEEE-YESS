import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  ShieldCheck,
  ChevronDown,
  Send,
  CheckCircle2,
  Orbit,
  Mail,
  Radio,
} from 'lucide-react';
import { GENERAL_RULES, RISK_TIERS, FAQ_ITEMS } from '../data/science';

const TIER_STYLES = {
  emerald: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200',
  cyan: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200',
  amber: 'border-amber-400/45 bg-amber-500/12 text-amber-200',
  crimson: 'border-rose-400/50 bg-rose-500/12 text-rose-200',
};

export default function SafetyAndInfoSections({ onCopyToast }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactErr, setContactErr] = useState('');

  const handleContact = (e) => {
    e.preventDefault();
    if (!contactName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim()) || !contactMsg.trim()) {
      setContactErr('Please provide your name, a valid email address, and your inquiry.');
      return;
    }
    setContactErr('');
    setContactSent(true);
    onCopyToast('Transmission logged with T₀ Support Desk.');
  };

  return (
    <>
      {/* Safety Center & Butterfly Effect Rules */}
      <section id="safety" className="relative z-10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-amber-300 uppercase">
              <ShieldAlert className="h-3.5 w-3.5" />
              Butterfly Effect · Safety Center
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Temporal Rules &amp; Risk Classifications
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Every authorized traveler must abide by strict zero-contamination rules designed to
              prevent historical interference and catastrophic timeline divergence.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* 8 General Rules */}
            <div className="glass-panel rounded-2xl p-6 lg:col-span-7">
              <h3 className="mb-4 font-mono text-xs font-bold tracking-widest text-emerald-300 uppercase">
                8 Core Temporal Travel Directives
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {GENERAL_RULES.map((rule, idx) => (
                  <div
                    key={rule}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#040c0a]/65 p-3 text-xs leading-relaxed text-slate-200"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 font-mono text-[10px] font-bold text-emerald-300">
                      0{idx + 1}
                    </span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Risk Tiers */}
            <div className="space-y-3 lg:col-span-5">
              {RISK_TIERS.map((tier) => (
                <div
                  key={tier.level}
                  className={`rounded-2xl border p-4 ${TIER_STYLES[tier.color]}`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-bold uppercase">
                    <span>
                      {tier.level}: {tier.name}
                    </span>
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200/90">{tier.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Contact & About */}
      <section id="faq" className="relative z-10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <div className="mb-2 font-mono text-xs tracking-[0.22em] text-emerald-300 uppercase">
                Frequently Asked Questions
              </div>
              <h2 className="mb-6 font-display text-3xl font-bold text-white">
                Briefing &amp; Clarifications
              </h2>
              <div className="space-y-3">
                {FAQ_ITEMS.map((item, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className={`glass-panel overflow-hidden rounded-xl border transition-colors ${
                        open ? 'border-emerald-400/40' : 'border-white/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left"
                      >
                        <span className="text-sm font-semibold text-white">{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-emerald-300 transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-white/5 px-5 py-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* About + Support Contact Card */}
            <div className="space-y-6 lg:col-span-5">
              <div className="glass-panel rounded-2xl p-6">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#e5c67f] uppercase">
                  <Radio className="h-3.5 w-3.5" />
                  About CHRONOVERSE
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Science-Inspired Exploration
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  CHRONOVERSE is a fictional luxury spacetime-transit agency created for the
                  IEEE-YESS interactive web challenge. While our wormhole portals, ChronoCore
                  reactor, and booking corridors are imaginative fiction, every physical constraint
                  is respectfully anchored in real relativity and thermodynamics.
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-6">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-emerald-300 uppercase">
                  <Mail className="h-3.5 w-3.5" />
                  Support Transmission Desk
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Contact Temporal Ops
                </h3>

                {contactSent ? (
                  <div className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-500/12 p-4 text-xs text-emerald-100">
                    <div className="flex items-center gap-2 font-mono font-bold text-emerald-300 uppercase">
                      <CheckCircle2 className="h-4 w-4" /> Signal Received
                    </div>
                    <p className="mt-1">
                      Your message has been routed to T₀ Kyoto Control. (Fictional prototype demo.)
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSent(false);
                        setContactName('');
                        setContactEmail('');
                        setContactMsg('');
                      }}
                      className="mt-3 cursor-pointer font-mono text-[11px] text-emerald-300 underline"
                    >
                      Send another transmission
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContact} className="mt-4 space-y-3">
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/85 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400/60 focus:outline-none"
                    />
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Your email"
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/85 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400/60 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Ask about corridors, standby holds, or relativistic physics..."
                      className="w-full rounded-xl border border-emerald-400/22 bg-[#040c0a]/85 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400/60 focus:outline-none"
                    />
                    {contactErr && <p className="text-[11px] text-rose-400">{contactErr}</p>}
                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 py-2.5 font-mono text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Transmit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#030807]/90 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <Orbit className="h-6 w-6 text-emerald-400" />
            <div>
              <div className="font-display text-sm font-bold tracking-[0.2em] text-white">
                CHRONO<span className="text-emerald-300">VERSE</span>
              </div>
              <div className="font-mono text-[10px] text-slate-500">
                Beyond Time. Beyond Imagination. · Fictional Time-Travel Agency Prototype
              </div>
            </div>
          </div>
          <div className="font-mono text-[10px] text-slate-500">
            Built for IEEE-YESS · Established physics distinguished from speculative &amp; fictional
            lore.
          </div>
        </div>
      </footer>
    </>
  );
}
