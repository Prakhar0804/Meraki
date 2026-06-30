import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll active highlight indicator
      const sections = ['about', 'work-chill', 'menu', 'gallery', 'reviews', 'info'];
      let current = 'hero';
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el && window.scrollY >= (el.offsetTop - 150)) {
          current = sectionId;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const handleMobileNavClick = (sectionId: string) => {
    toggleMobileMenu();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: var(--transition-smooth);
          padding: 1.75rem 2.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        header.scrolled {
          padding: 1rem 2.5rem;
          background-color: rgba(250, 246, 240, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 2.5px solid var(--color-secondary);
          box-shadow: 0 4px 20px rgba(44, 34, 30, 0.05);
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-img {
          height: 46px;
          width: auto;
          border-radius: 50%;
          border: 2px solid var(--color-secondary);
        }

        .logo-text {
          font-family: var(--font-display);
          font-size: 1.65rem;
          font-weight: 700;
          color: var(--color-secondary);
          letter-spacing: -0.01em;
        }

        nav.nav-desktop {
          display: flex;
          align-items: center;
          gap: 2rem;
          background-color: var(--color-white);
          border: 2px solid var(--color-secondary);
          padding: 0.5rem 1.75rem;
          border-radius: 50px;
          box-shadow: 3px 3px 0px var(--color-secondary);
        }

        nav.nav-desktop a {
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-secondary);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          transition: var(--transition-fast);
        }

        nav.nav-desktop a:hover, nav.nav-desktop a.active {
          color: var(--color-accent);
          background-color: rgba(44, 34, 30, 0.03);
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: var(--color-white);
          border: 2px solid var(--color-secondary);
          cursor: pointer;
          z-index: 1002;
          padding: 10px;
          border-radius: 50%;
          box-shadow: 2px 2px 0px var(--color-secondary);
          transition: var(--transition-fast);
        }

        .hamburger:hover {
          transform: translate(-1px, -1px);
          box-shadow: 3px 3px 0px var(--color-secondary);
        }

        .hamburger span {
          display: block;
          width: 22px;
          height: 2.5px;
          background-color: var(--color-secondary);
          transition: var(--transition-fast);
          transform-origin: 2px 2px;
        }

        .hamburger.active span:nth-child(1) {
          transform: rotate(45deg) translate(2px, 1px);
        }
        .hamburger.active span:nth-child(2) {
          opacity: 0;
        }
        .hamburger.active span:nth-child(3) {
          transform: rotate(-45deg) translate(1px, -2px);
        }

        .nav-mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background-color: var(--color-primary);
          z-index: 1001;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          transform: translateY(-100%);
          transition: var(--transition-smooth);
          gap: 2rem;
          padding: 2rem;
        }

        .nav-mobile-overlay.active {
          transform: translateY(0);
        }

        .nav-mobile-overlay a {
          font-family: var(--font-display);
          font-size: 2.25rem;
          font-weight: 600;
          color: var(--color-secondary);
          transition: var(--transition-fast);
        }

        .nav-mobile-overlay a:hover {
          color: var(--color-accent);
          transform: rotate(-2deg) scale(1.05);
        }

        .nav-mobile-status {
          margin-top: 1rem;
          padding: 0.5rem 1.25rem;
          border-radius: 50px;
          background-color: var(--color-white);
          color: var(--color-secondary);
          font-weight: 700;
          font-size: 0.82rem;
          text-transform: uppercase;
          border: 2px solid var(--color-secondary);
          box-shadow: 3px 3px 0px var(--color-secondary);
        }

        @media (max-width: 992px) {
          nav.nav-desktop, header .btn-tactile {
            display: none;
          }
          .hamburger {
            display: flex;
          }
        }
      `}</style>

      <header className={`${isScrolled ? 'scrolled' : ''} animate-header`}>
        <div className="logo-container">
          <img className="logo-img" src="/meraki logo.png" alt="Cafe Meraki Logo" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
          <span className="logo-text">meraki.</span>
        </div>
        <nav className="nav-desktop">
          <a href="#about" className={activeSection === 'about' ? 'active' : ''}>Vibe</a>
          <a href="#work-chill" className={activeSection === 'work-chill' ? 'active' : ''}>Features</a>
          <a href="#menu" className={activeSection === 'menu' ? 'active' : ''}>Menu</a>
          <a href="#gallery" className={activeSection === 'gallery' ? 'active' : ''}>Gallery</a>
          <a href="#reviews" className={activeSection === 'reviews' ? 'active' : ''}>Reviews</a>
          <a href="#info" className={activeSection === 'info' ? 'active' : ''}>Find Us</a>
        </nav>
        <button className="btn-tactile" onClick={onOpenBooking}>
          Book Table
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
        <button className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu} aria-label="Toggle navigation menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Mobile Navigation Overlay */}
      <div className={`nav-mobile-overlay ${isMobileMenuOpen ? 'active' : ''}`}>
        <a href="#about" onClick={() => handleMobileNavClick('about')}>Vibe</a>
        <a href="#work-chill" onClick={() => handleMobileNavClick('work-chill')}>Features</a>
        <a href="#menu" onClick={() => handleMobileNavClick('menu')}>Menu</a>
        <a href="#gallery" onClick={() => handleMobileNavClick('gallery')}>Gallery</a>
        <a href="#reviews" onClick={() => handleMobileNavClick('reviews')}>Reviews</a>
        <a href="#info" onClick={() => handleMobileNavClick('info')}>Find Us</a>
        <button className="btn-tactile" onClick={() => { toggleMobileMenu(); onOpenBooking(); }} style={{ marginTop: '1rem' }}>
          Book Table
        </button>
        <span className="nav-mobile-status">Open 12:00 PM - 11:00 PM</span>
      </div>
    </>
  );
};
