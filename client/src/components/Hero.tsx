import React from 'react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <>
      <style>{`
        .hero-section {
          min-height: 100vh;
          padding: 8.5rem 2rem 4.5rem;
          display: flex;
          align-items: center;
          background-color: var(--color-primary);
          position: relative;
          overflow: hidden;
        }

        /* Abstract sketchy shape elements */
        .hero-shape-star {
          position: absolute;
          top: 15%;
          right: 8%;
          color: var(--color-accent);
          opacity: 0.85;
          animation: spinStar 8s linear infinite;
          z-index: 1;
        }

        .hero-shape-swirl {
          position: absolute;
          bottom: 12%;
          left: 4%;
          color: var(--color-accent);
          opacity: 0.6;
          z-index: 1;
        }

        @keyframes spinStar {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          align-items: center;
          width: 100%;
          z-index: 2;
        }

        .hero-text-side {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .hero-badge-row {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
        }

        .hero-badge {
          background-color: var(--color-white);
          border: 2px solid var(--color-secondary);
          color: var(--color-secondary);
          padding: 0.4rem 1rem;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          box-shadow: 3px 3px 0px var(--color-secondary);
        }

        .hero-badge.rating {
          background-color: #FFF3EB;
          border-color: #994106;
          color: #994106;
          box-shadow: 3px 3px 0px #994106;
        }

        .hero-section h1 {
          font-size: 3.5rem;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
        }

        .hero-highlight-swirl {
          position: relative;
          display: inline-block;
        }

        .hero-highlight-swirl::after {
          content: '';
          position: absolute;
          left: -4%;
          bottom: -5px;
          width: 108%;
          height: 14px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 10' preserveAspectRatio='none'%3E%3Cpath d='M0,7 C30,2 70,2 100,7 L100,10 C70,5 30,5 0,10 Z' fill='%23D4A373'/%3E%3C/svg%3E");
          background-size: 100% 100%;
          background-repeat: no-repeat;
          z-index: -1;
        }

        .hero-description {
          font-size: 1.15rem;
          color: var(--color-muted);
          line-height: 1.6;
          margin-bottom: 2.5rem;
          max-width: 580px;
        }

        .hero-cta-buttons {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        /* Tilted Polaroid style main banner frame */
        .hero-image-frame {
          position: relative;
          background-color: var(--color-white);
          border: 3px solid var(--color-secondary);
          padding: 1.25rem 1.25rem 2.5rem;
          border-radius: 16px;
          box-shadow: 12px 12px 0px var(--color-accent);
          transform: rotate(1.8deg);
          transition: var(--transition-smooth);
        }

        .hero-image-frame:hover {
          transform: rotate(-1deg) scale(1.02);
          box-shadow: 16px 16px 0px var(--color-secondary);
        }

        .hero-img-inner {
          border: 2px solid var(--color-secondary);
          border-radius: 8px;
          overflow: hidden;
          aspect-ratio: 4 / 5;
        }

        .hero-img-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-caption-note {
          text-align: center;
          margin-top: 1.25rem;
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 500;
          color: var(--color-secondary);
          letter-spacing: -0.01em;
          transform: rotate(-1deg);
        }

        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 3.5rem;
          }
          .hero-section h1 {
            font-size: 2.75rem;
          }
          .hero-image-frame {
            max-width: 480px;
            margin: 0 auto;
          }
        }

        @media (max-width: 480px) {
          .hero-section h1 {
            font-size: 2.25rem;
          }
          .hero-cta-buttons {
            flex-direction: column;
            width: 100%;
            gap: 1rem;
          }
          .hero-cta-buttons .btn-tactile {
            width: 100%;
          }
        }
      `}</style>

      <section className="hero-section" id="hero">
        {/* Sketchy stars & swirl decorations */}
        <div className="hero-shape-star">
          <svg width="45" height="45" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
          </svg>
        </div>
        <div className="hero-shape-swirl">
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M10,80 Q30,50 60,60 T90,20" />
            <circle cx="90" cy="20" r="3" fill="currentColor"/>
          </svg>
        </div>

        <div className="container hero-grid">
          {/* Left Text Column */}
          <div className="hero-text-side animate-hero-text">
            <div className="hero-badge-row">
              <span className="hero-badge rating">✨ RATED 4.3 ON GOOGLE</span>
              <span className="hero-badge">☕ Civil Lines, Allahabad</span>
            </div>
            
            <h1>
              Cozy Coffee Sanctuary & <span className="hero-highlight-swirl">Pinterest Vibe</span> in Civil Lines
            </h1>
            
            <p className="hero-description">
              Step into Cafe Meraki—where premium Italian espresso meets calm, aesthetic interiors. A beautiful, handcrafted spot built for productive laptop sessions, cozy book reads, and perfect catch-ups.
            </p>
            
            <div className="hero-cta-buttons">
              <button className="btn-tactile" onClick={onOpenBooking}>
                Book a Table
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <a href="#menu" className="btn-tactile btn-tactile-secondary">
                View Menu
              </a>
            </div>
          </div>

          {/* Right Polaroid Photo Column */}
          <div className="hero-image-frame-container animate-hero-frame">
            <div className="hero-image-frame">
              <div className="hero-img-inner">
                <img src="/hero image.png" alt="Cafe Meraki Premium Interior Aesthetic" />
              </div>
              <div className="hero-caption-note">
                ✨ Warm Cafe Lights & Calm Workspaces
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
