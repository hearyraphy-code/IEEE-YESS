export const SCIENCE_CATEGORIES = [
  { id: 'all', label: 'All Concepts' },
  { id: 'ESTABLISHED', label: 'Established Physics' },
  { id: 'THEORETICAL', label: 'Theoretical / Math' },
  { id: 'SPECULATIVE', label: 'Speculative Hypotheses' },
  { id: 'FICTIONAL', label: 'Fictional CHRONOVERSE' },
];

export const STATUS_STYLES = {
  ESTABLISHED: {
    label: 'ESTABLISHED',
    desc: 'Experimentally Proven',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
    dotClass: 'bg-emerald-400',
  },
  THEORETICAL: {
    label: 'THEORETICAL',
    desc: 'Math Solution in GR',
    badgeClass: 'bg-[#d4af63]/15 text-[#edd49a] border-[#d4af63]/45',
    dotClass: 'bg-[#d4af63]',
  },
  SPECULATIVE: {
    label: 'SPECULATIVE',
    desc: 'Unresolved / Constrained',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
    dotClass: 'bg-amber-400',
  },
  FICTIONAL: {
    label: 'FICTIONAL',
    desc: 'CHRONOVERSE Invention',
    badgeClass: 'bg-teal-500/15 text-teal-200 border-teal-400/40',
    dotClass: 'bg-teal-300',
  },
};

export const SCIENCE_CONCEPTS = [
  {
    id: 'spacetime',
    title: '4D Spacetime & Light Cones',
    category: 'ESTABLISHED',
    group: 'Relativity',
    summary:
      'Space and time form a single four-dimensional manifold. Every object follows a worldline restricted inside its future light cone by the speed of light c.',
    details: [
      'Einstein unified space and time in special (1905) and general (1915) relativity.',
      'No massive object or causal signal can travel faster than c (299,792,458 m/s).',
      'Matter and energy curve spacetime; what we feel as gravity is curved geometry dictating how clocks tick.',
    ],
    formula: 'ds² = −c²dt² + dx² + dy² + dz²',
  },
  {
    id: 'velocity-dilation',
    title: 'Velocity-Based Time Dilation',
    category: 'ESTABLISHED',
    group: 'Forward Time Travel',
    summary:
      'A clock moving fast relative to an observer ticks slower from that observer’s frame—making high-speed forward time travel real, proven physics.',
    details: [
      'Measured routinely in particle accelerators where fast muons survive far longer than stationary muons.',
      'At 99.5% of light speed, 1 year onboard equals ~10 years elapsed on Earth (γ ≈ 10).',
      'Energy demands for accelerating macro-scale spacecraft to relativistic speeds remain immense.',
    ],
    formula: 'γ = 1 / √(1 − v²/c²)',
  },
  {
    id: 'grav-dilation',
    title: 'Gravitational Time Dilation',
    category: 'ESTABLISHED',
    group: 'Forward Time Travel',
    summary:
      'Clocks deeper inside a strong gravitational potential tick slower than clocks farther away. Forward drift is measured daily by atomic clocks and GPS.',
    details: [
      'GPS satellites run ~38 microseconds faster per day than ground clocks (combining +45 µs gravitational & −7 µs velocity effects).',
      'Without relativistic corrections, satellite navigation errors would accumulate ~11 km every single day.',
      'Optical lattice clocks can already measure gravitational time differences across a height change of millimeters.',
    ],
    formula: 'Δt_proper = Δt_∞ · √(1 − r_s / r)',
  },
  {
    id: 'arrow-entropy',
    title: 'Arrow of Time & Entropy',
    category: 'ESTABLISHED',
    group: 'Thermodynamics',
    summary:
      'The Second Law of Thermodynamics gives macroscopic events a one-way arrow from lower to higher entropy, even though microscopic laws are largely time-symmetric.',
    details: [
      'Heat flows from hot to cold, broken glass does not reassemble, and memories record the past rather than the future.',
      'Important precision: entropy explains why everyday processes appear irreversible, though entropy alone does not mathematically prove backward travel impossible.',
    ],
    formula: 'ΔS_universe ≥ 0',
  },
  {
    id: 'quantum-entanglement',
    title: 'Quantum Mechanics & Entanglement',
    category: 'ESTABLISHED',
    group: 'Quantum Limits',
    summary:
      'Quantum superposition, uncertainty, and entanglement shape the microscopic world—but entanglement CANNOT transmit information faster than light.',
    details: [
      'No-communication theorem prevents using entangled pairs to send messages backward in time or faster than c.',
      'Quantum field theory (QFT) places fierce back-reaction constraints on curved spacetime near proposed wormhole throats.',
    ],
    formula: 'Δx · Δp ≥ ℏ / 2',
  },
  {
    id: 'ctc',
    title: 'Closed Timelike Curves (CTCs)',
    category: 'THEORETICAL',
    group: 'Backward Loopholes',
    summary:
      'Certain exact mathematical solutions to Einstein’s field equations contain worldlines that loop back to their own past spacetime coordinate.',
    details: [
      'Appears in Gödel’s rotating universe, infinitely long Tipler cylinders, and accelerated wormhole geometries.',
      'A mathematical solution does not guarantee physical realizability—most require unphysical matter distributions or infinite cylinders.',
    ],
    formula: 'G_μν + Λg_μν = (8πG/c⁴) T_μν',
  },
  {
    id: 'kerr-bh',
    title: 'Rotating Kerr Black Holes',
    category: 'THEORETICAL',
    group: 'Backward Loopholes',
    summary:
      'Spinning black holes drag spacetime around them (frame dragging) and mathematically feature complex interior ring-singularity geometry.',
    details: [
      'Realistically, inner Cauchy horizons appear wildly unstable to infalling blueshifted radiation.',
      'Far outside the horizon, however, spinning black holes enable legitimate gravitational time-dilation observation platforms.',
    ],
    formula: 'J / M ≤ GM / c',
  },
  {
    id: 'wormholes',
    title: 'Morris–Thorne Traversable Wormholes',
    category: 'SPECULATIVE',
    group: 'Backward Loopholes',
    summary:
      'Hypothetical spacetime bridges connecting two distant regions (or epochs if one mouth undergoes relativistic time dilation), requiring exotic negative energy to stay open.',
    details: [
      'Must violate the Null Energy Condition using negative energy density (only microscopic Casimir-like effects are proven in labs).',
      'Even if stabilized, you can only travel back to the moment the wormhole mouth was created (Epoch Wall T₀).',
    ],
    formula: 'ρ + p < 0 (Exotic Matter Bound)',
  },
  {
    id: 'chronology-protection',
    title: 'Hawking Chronology Protection',
    category: 'SPECULATIVE',
    group: 'Scientific Barriers',
    summary:
      'Stephen Hawking conjectured that quantum vacuum fluctuations amplify catastrophically near any nascent time machine, destroying the throat before loops form.',
    details: [
      'Virtual particles looping repeatedly through a wormhole throat could create an infinite energy-density spike (modeled in our Neo-Tokyo 2089 alert!).',
      'A full theory of quantum gravity is needed to prove or refute this conjecture definitively.',
    ],
    formula: '⟨T_μν⟩ → ∞ at Cauchy Horizon',
  },
  {
    id: 'cosmic-strings',
    title: 'Cosmic Strings',
    category: 'SPECULATIVE',
    group: 'Backward Loopholes',
    summary:
      'Hypothetical ultra-dense topological defects left over from early-universe phase transitions; Gott showed two fast-passing infinite strings create mathematical CTCs.',
    details: [
      'No cosmic string has ever been observationally confirmed in astronomical surveys.',
      'Real finite-length strings carry immense mass and would demand astronomical energy budgets far beyond civilization.',
    ],
    formula: 'μ ≈ 10²¹ kg / m (Hypothetical)',
  },
  {
    id: 'chronocore-sys',
    title: 'ChronoCore Temporal Drive',
    category: 'FICTIONAL',
    group: 'CHRONOVERSE Tech',
    summary:
      'CHRONOVERSE’s fictional engineering layer: stabilized Casimir-inspired apertures, Return Anchors, ChronoShields, and Paradox Detection arrays.',
    details: [
      'Purely imaginative worldbuilding built to respect real constraints (T₀ epoch walls, 1:1 mass-balance counterweights, Hawking feedback damping).',
      'Allows believable storytelling without pretending impossible negative-energy reactors exist today.',
    ],
    formula: 'STATUS: FICTIONAL PROPULSION LORE',
  },
];

export const PARADOXES = [
  {
    name: 'Grandfather Paradox',
    question: 'What if a traveler alters an event that prevents their own birth or departure?',
    realScience:
      'Creates a logical contradiction in single-timeline physics. The Novikov Self-Consistency Principle posits that only paradox-free histories have nonzero probability.',
    protocol:
      'CHRONOVERSE deploys strict Novikov damping filters and prohibits any travel intersecting personal ancestry worldlines.',
    accent: 'cyan',
  },
  {
    name: 'Bootstrap Paradox',
    question: 'How can an idea, blueprint, or artifact exist without an original creator?',
    realScience:
      'A causal loop where information originates from nowhere inside the loop itself, violating intuitive thermodynamic and informational origin chains.',
    protocol:
      'All future schematics, notebooks, and metallic alloys undergo pre-transit confiscation and digital scrubbing.',
    accent: 'violet',
  },
  {
    name: 'Predestination Paradox',
    question: 'What if attempting to stop a disaster ends up being the exact action that triggers it?',
    realScience:
      'Consistent with closed single-history models where traveler actions are already woven into the established spacetime manifold.',
    protocol:
      'Passive observation only in high-volatility corridors; ChronoShield cloaking isolates observers from causal chains.',
    accent: 'amber',
  },
  {
    name: 'Butterfly Effect',
    question: 'Can a tiny perturbation in an earlier era cascade into catastrophic modern divergence?',
    realScience:
      'Deterministic chaos amplifies minuscule initial-condition changes exponentially over time in complex systems (weather, ecology, societies).',
    protocol:
      'Mandatory ISO-9 quarantine bubbles, zero-footprint rules, and explicit Risk Acknowledgment gates for Level 3 & 4 journeys.',
    accent: 'crimson',
  },
];

export const CHRONOCORE_COMPONENTS = [
  {
    id: 'reactor',
    code: 'CC-01',
    name: 'ChronoCore Reactor',
    status: 'FICTIONAL',
    role: 'Primary Power Source',
    desc: 'A fictional vacuum-harmonic energy source driving aperture initiation and field containment coils.',
    telemetry: 'Output: 4.8 PJ Pulse · Containment: Nominal',
  },
  {
    id: 'chamber',
    code: 'CC-02',
    name: 'Spacetime Stabilization Chamber',
    status: 'FICTIONAL',
    role: 'Gateway Geometry Housing',
    desc: 'Superconducting toroidal bay that shapes and sustains the fictional traversable throat geometry.',
    telemetry: 'Throat Diameter: 4.2 m · Drift: ±0.002 mm',
  },
  {
    id: 'nav',
    code: 'CC-03',
    name: 'Temporal Navigation Computer',
    status: 'FICTIONAL',
    role: '4D Geodesic Coordinate Solver',
    desc: 'Calculates planetary orbital displacement so travelers arrive on Earth—not floating in deep empty space.',
    telemetry: 'Frame Precision: 10⁻¹⁵ s · Solar Drift Synced',
  },
  {
    id: 'chronometer',
    code: 'CC-04',
    name: 'Quantum Chronometer',
    status: 'FICTIONAL',
    role: 'Relativistic Drift Tracker',
    desc: 'Measures cumulative proper-time offset between departure T₀ atomic clocks and destination reference frames.',
    telemetry: 'Δτ Resolution: 0.1 ns · Dual-Beacon Lock',
  },
  {
    id: 'shield',
    code: 'CC-05',
    name: 'ChronoShield Field',
    status: 'FICTIONAL',
    role: 'Environmental & Tidal Barrier',
    desc: 'Protects travelers from gravitational shear, exotic radiation spikes, and prehistoric bio-aerosols.',
    telemetry: 'Shield Integrity: 99.98% · ISO-9 Isolation',
  },
  {
    id: 'anchor',
    code: 'CC-06',
    name: 'Return Anchor',
    status: 'FICTIONAL',
    role: 'Home-Epoch Tether',
    desc: 'Establishes a locked reference signature at T₀ so expeditions automatically snap back on schedule.',
    telemetry: 'Anchor Signal: Locked · Failsafe: Auto-Recall',
  },
  {
    id: 'paradox',
    code: 'CC-07',
    name: 'Paradox Detection System',
    status: 'FICTIONAL',
    role: 'Causality Monitor',
    desc: 'Continuously scans local timeline entropy variance and shuts aperture shutters before feedback cascades.',
    telemetry: 'Threshold: Nominal (Alert Active on Mouth B)',
  },
];

export const JUMP_SEQUENCE = [
  { step: '01', title: 'Select Corridor', detail: 'Choose an epoch & verify open gateway status.' },
  { step: '02', title: 'Availability Check', detail: 'Verify no T₀ epoch lock or Hawking alert.' },
  { step: '03', title: '4D Coordinate Lock', detail: 'Compute Earth’s orbital, galactic & temporal vector.' },
  { step: '04', title: 'Risk & Ballast Gate', detail: 'Accept warnings & schedule 1:1 H₂O counterweight.' },
  { step: '05', title: 'Gateway Stabilization', detail: 'Power ChronoCore coils & balance Casimir cavity.' },
  { step: '06', title: 'Portal Traversal', detail: 'Cross the throat with active ChronoShield.' },
  { step: '07', title: 'Arrival Confirmation', detail: 'Verify local atmosphere, epoch & beacon lock.' },
  { step: '08', title: 'Anchor Monitoring', detail: 'Maintain continuous Return Anchor sync.' },
  { step: '09', title: 'Controlled Return', detail: 'Execute timed recall & quarantine clearance.' },
];

export const GENERAL_RULES = [
  'Do not interfere with major historical events or political figures.',
  'Do not introduce advanced future technology, polymers, or batteries into the past.',
  'Do not reveal future historical outcomes, scientific laws, or disasters.',
  'Do not remove historically significant objects, fossils, or genetic material.',
  'Do not interact with or observe your own past self within close proximity.',
  'Do not attempt unauthorized micro-jumps outside designated coordinates.',
  'Maintain uninterrupted Quantum Chronometer communication with T₀ Control.',
  'Strictly obey Return-Anchor countdowns and mass-balance luggage limits.',
];

export const RISK_TIERS = [
  {
    level: 'Level 1',
    name: 'Low Risk',
    color: 'emerald',
    desc: 'Anchored heritage corridors or T₀ hubs with minimal environmental stress and stable causality.',
  },
  {
    level: 'Level 2',
    name: 'Moderate Risk',
    color: 'cyan',
    desc: 'Notable historical immersion rules, particulate/low-gravity conditions, and strict cultural screening.',
  },
  {
    level: 'Level 3',
    name: 'High Risk',
    color: 'amber',
    desc: 'Elevated radiation, causality volatility, or active gateway stress. Mandatory risk waiver required.',
  },
  {
    level: 'Level 4',
    name: 'Extreme Risk',
    color: 'crimson',
    desc: 'Prehistoric biosphere or deep black-hole ergosphere dilation. Signed acknowledgment & quarantine mandatory.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Is time travel scientifically possible in reality?',
    a: 'Forward time travel is already proven physics! Through special-relativistic velocity time dilation and general-relativistic gravitational time dilation, moving fast or sitting deep in a gravity well genuinely slows your clock relative to distant observers. Backward time travel, however, has never been experimentally demonstrated and faces steep quantum and thermodynamic barriers.',
  },
  {
    q: 'Can humans really travel into the past?',
    a: 'Not with any known technology. Einstein’s equations mathematically permit exotic solutions like closed timelike curves and traversable wormholes, but keeping a wormhole open requires hypothetical negative energy density, and Hawking’s Chronology Protection Conjecture suggests quantum fluctuations may destroy any backward loop immediately.',
  },
  {
    q: 'Why is Ancient Egypt (2500 BCE) unavailable on CHRONOVERSE?',
    a: 'Under real traversable-wormhole physics, you cannot travel back earlier than the moment a receiving wormhole mouth was constructed. Because our agency’s T₀ Epoch Wall opened in 2026 CE, Ancient Egypt faces a hard Pre-T₀ Epoch Lock and gateway instability warning—blocking bookings.',
  },
  {
    q: 'What is the Mass-Balance Ballast Counterweight in the booking form?',
    a: 'To make our fictional world feel grounded in conservation laws, every traveler’s exact mass (kg) is balanced by an equal mass of inert H₂O or basalt ballast pushed across the opposite mouth so local gravitational equilibrium at Mouth A & B stays constant.',
  },
  {
    q: 'What happens during the Neo-Tokyo (2089) Temporal Emergency?',
    a: 'A simulated Hawking feedback spike triggered automated damping shutters at Mouth B. New departures are blocked immediately, and affected guests can either reroute instantly to Luna Base Tycho (2145 CE) with a 15% stability discount or lock a +30-day standby reschedule window.',
  },
  {
    q: 'Are the ChronoCore Reactor and Return Anchor real devices?',
    a: 'No—they are clearly marked fictional science-fiction inventions created for CHRONOVERSE’s worldbuilding. We always label every concept clearly as Established Physics, Theoretical Math, Speculative Hypothesis, or Fictional Tech.',
  },
  {
    q: 'Can quantum entanglement send messages backward in time?',
    a: 'No. Despite popular sci-fi myths, the quantum no-communication theorem proves entanglement correlations cannot transmit classical information faster than light or into the past.',
  },
  {
    q: 'Where are my bookings stored and can I cancel a journey?',
    a: 'Your expedition boarding passes and standby holds persist cleanly inside your browser’s local storage. Open the "My Passes" drawer in the top navigation bar anytime to view reference codes, print boarding passes, or cancel reservations.',
  },
];
