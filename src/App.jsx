import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { DESTINATIONS } from './data/destinations';
import HorologyBackground from './components/HorologyBackground';
import EmergencyBanner from './components/EmergencyBanner';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import DestinationModal from './components/DestinationModal';
import RiskWarningModal from './components/RiskWarningModal';
import EmergencyModal from './components/EmergencyModal';
import BookingDrawer from './components/BookingDrawer';
import MyBookingsDrawer from './components/MyBookingsDrawer';
import ScienceLabSection from './components/ScienceLabSection';
import SafetyAndInfoSections from './components/SafetyAndInfoSections';

const STORAGE_KEY = 'chronoverse_bookings_v1';
const BG_MODE_KEY = 'chronoverse_horology_mode_v1';

export default function App() {
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [detailDest, setDetailDest] = useState(null);
  const [riskGateDest, setRiskGateDest] = useState(null);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    destinationId: 'kyoto-2026',
    dateOffsetDays: 7,
    discountPercent: 0,
    isStandbyMode: false,
  });
  const [bgIntensity, setBgIntensity] = useState(() => {
    try {
      const saved = localStorage.getItem(BG_MODE_KEY);
      return saved === 'calm' || saved === 'subtle' || saved === 'full' ? saved : 'full';
    } catch {
      return 'full';
    }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(BG_MODE_KEY, bgIntensity);
    } catch {
      // Ignore storage errors
    }
  }, [bgIntensity]);

  const cycleBgIntensity = () => {
    const order = ['full', 'subtle', 'calm'];
    const next = order[(order.indexOf(bgIntensity) + 1) % order.length];
    setBgIntensity(next);
    showToast(`Background clocks: ${next.toUpperCase()} mode.`);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [bookings]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__cvToastTimer);
    window.__cvToastTimer = window.setTimeout(() => setToast(null), 3200);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRequestBook = (dest) => {
    setDetailDest(null);
    if (!dest) return;
    if (dest.status === 'unavailable') {
      setDetailDest(dest);
      return;
    }
    if (dest.status === 'emergency') {
      setEmergencyOpen(true);
      return;
    }
    if (dest.isHighRisk && dest.riskLevel >= 3) {
      setRiskGateDest(dest);
      return;
    }
    setBookingState({
      isOpen: true,
      destinationId: dest.id,
      dateOffsetDays: 7,
      discountPercent: 0,
      isStandbyMode: false,
    });
  };

  const handleRiskConfirmed = (dest) => {
    setRiskGateDest(null);
    setBookingState({
      isOpen: true,
      destinationId: dest.id,
      dateOffsetDays: 7,
      discountPercent: 0,
      isStandbyMode: false,
    });
  };

  const handleSwitchAlternative = (altDest, discountPercent) => {
    setEmergencyOpen(false);
    setBookingState({
      isOpen: true,
      destinationId: altDest.id,
      dateOffsetDays: 7,
      discountPercent,
      isStandbyMode: false,
    });
    showToast(`Rerouted to ${altDest.name} with ${discountPercent}% stability discount.`);
  };

  const handleRescheduleStandby = (affectedDest, offsetDays) => {
    setEmergencyOpen(false);
    setBookingState({
      isOpen: true,
      destinationId: affectedDest.id,
      dateOffsetDays: offsetDays,
      discountPercent: 0,
      isStandbyMode: true,
    });
    showToast(`Standby window shifted +${offsetDays} days for ${affectedDest.name}.`);
  };

  const handleBookingCreated = (record) => {
    setBookings((prev) => [record, ...prev]);
    showToast(`Boarding Pass ${record.reference} issued!`);
  };

  const handleDeleteBooking = (reference) => {
    setBookings((prev) => prev.filter((b) => b.reference !== reference));
    showToast(`Reservation ${reference} cancelled.`);
  };

  const handleCopyRef = async (ref) => {
    try {
      await navigator.clipboard.writeText(ref);
      showToast(`Copied ${ref} to clipboard.`);
    } catch {
      showToast(`Reference: ${ref}`);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#040908] text-slate-100 cosmic-grid">
      <HorologyBackground intensity={bgIntensity} />

      {/* Global Non-Dismissible Temporal Emergency Banner */}
      <EmergencyBanner onOpenEmergency={() => setEmergencyOpen(true)} />

      {/* Navigation */}
      <Navbar
        bookingCount={bookings.length}
        bgIntensity={bgIntensity}
        onCycleBg={cycleBgIntensity}
        onOpenBookings={() => setMyBookingsOpen(true)}
        onOpenPrimaryBooking={() =>
          setBookingState({
            isOpen: true,
            destinationId: 'kyoto-2026',
            dateOffsetDays: 7,
            discountPercent: 0,
            isStandbyMode: false,
          })
        }
      />

      {/* Main Content */}
      <main>
        <HeroSection
          onExplore={() => scrollTo('destinations')}
          onOpenScience={() => scrollTo('science')}
        />

        <TimelineSection
          destinations={DESTINATIONS}
          onSelectDetails={(d) => setDetailDest(d)}
          onBookDestination={handleRequestBook}
          onOpenEmergency={() => setEmergencyOpen(true)}
        />

        <ScienceLabSection />

        <SafetyAndInfoSections onCopyToast={showToast} />
      </main>

      {/* Modals & Drawers */}
      <DestinationModal
        destination={detailDest}
        allDestinations={DESTINATIONS}
        onClose={() => setDetailDest(null)}
        onBook={handleRequestBook}
        onSelectAlternative={(alt) => setDetailDest(alt)}
        onOpenEmergency={() => setEmergencyOpen(true)}
      />

      <RiskWarningModal
        destination={riskGateDest}
        onCancel={() => setRiskGateDest(null)}
        onConfirm={handleRiskConfirmed}
      />

      <EmergencyModal
        isOpen={emergencyOpen}
        destinations={DESTINATIONS}
        onClose={() => setEmergencyOpen(false)}
        onSwitchAlternative={handleSwitchAlternative}
        onRescheduleStandby={handleRescheduleStandby}
      />

      <BookingDrawer
        isOpen={bookingState.isOpen}
        destinations={DESTINATIONS}
        initialDestinationId={bookingState.destinationId}
        initialDateOffsetDays={bookingState.dateOffsetDays}
        discountPercent={bookingState.discountPercent}
        isStandbyMode={bookingState.isStandbyMode}
        onClose={() => setBookingState((s) => ({ ...s, isOpen: false }))}
        onBookingCreated={handleBookingCreated}
        onCopyToast={showToast}
      />

      <MyBookingsDrawer
        isOpen={myBookingsOpen}
        bookings={bookings}
        onClose={() => setMyBookingsOpen(false)}
        onDelete={handleDeleteBooking}
        onCopy={handleCopyRef}
      />

      {/* Non-intrusive Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-400/45 bg-[#040c0a]/95 px-5 py-2.5 font-mono text-xs text-emerald-100 shadow-[0_8px_32px_rgba(16,185,129,0.25)] backdrop-blur-xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
