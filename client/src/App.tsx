import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WorkChill } from './components/WorkChill';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Info } from './components/Info';
import { Footer } from './components/Footer';
import { MobileMenuBar } from './components/MobileMenuBar';
import { ReservationModal } from './components/ReservationModal';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  useEffect(() => {
    // Hide preloader overlay after progress anim is done
    const timer = setTimeout(() => {
      setShowPreloader(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-wrapper">
      {/* Handcrafted Initial Landing Preloader */}
      <div className={`preloader ${!showPreloader ? 'fade-out' : ''}`} aria-hidden={!showPreloader}>
        <div className="preloader-logo">meraki.</div>
        <div className="preloader-bar-container">
          <div className="preloader-bar"></div>
        </div>
      </div>

      <Header onOpenBooking={openBooking} />
      
      <main>
        <Hero onOpenBooking={openBooking} />
        <About />
        <WorkChill />
        <Menu />
        <Gallery />
        <Reviews />
        <Info />
      </main>

      <Footer onOpenBooking={openBooking} />
      <MobileMenuBar />

      <ReservationModal isOpen={isBookingOpen} onClose={closeBooking} />
    </div>
  );
};

export default App;
