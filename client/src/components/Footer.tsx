import React from 'react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <>
      <style>{`
        footer {
          background-color: var(--color-secondary);
          color: var(--color-primary);
          padding: 5rem 2.5rem 8rem; /* Bottom padding accounts for mobile sticky thumb bar */
          border-top: 3px solid var(--color-secondary);
          position: relative;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 4rem;
          max-width: var(--max-width);
          margin: 0 auto;
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .footer-brand p {
          color: rgba(250, 246, 240, 0.7);
          font-size: 0.95rem;
          max-width: 320px;
          margin-bottom: 0;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .social-link {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: var(--color-white);
          color: var(--color-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
          border: 2px solid var(--color-secondary);
          box-shadow: 3px 3px 0px var(--color-accent);
        }

        .social-link:hover {
          background-color: var(--color-accent);
          color: var(--color-secondary);
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px var(--color-secondary);
        }

        .footer-links h4 {
          color: var(--color-white);
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 500;
          margin-bottom: 1.5rem;
          text-transform: lowercase;
          letter-spacing: -0.01em;
        }

        .footer-links ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: rgba(250, 246, 240, 0.7);
          font-size: 0.95rem;
          transition: var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--color-accent);
          padding-left: 4px;
        }

        .footer-copyright {
          max-width: var(--max-width);
          margin: 4rem auto 0;
          padding-top: 2rem;
          border-top: 2px solid rgba(250, 246, 240, 0.15);
          text-align: center;
          font-size: 0.88rem;
          color: rgba(250, 246, 240, 0.5);
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          footer {
            padding-bottom: 8rem;
          }
        }
      `}</style>

      <footer>
        <div className="footer-grid">
          {/* Brand section */}
          <div className="footer-brand">
            <span className="logo-text" style={{ color: 'var(--color-white)', fontSize: '1.85rem' }}>meraki.</span>
            <p>A premium multicuisine casual dining cafe in Civil Lines, Prayagraj. Enjoy gourmet bites, specialty Italian hot brews, and zesty Mexican platters.</p>
            <div className="social-links">
              <a href="https://www.instagram.com/cafemeraki.prayagraj/" className="social-link" target="_blank" rel="noreferrer" aria-label="Follow us on Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="footer-links">
            <h4>explore</h4>
            <ul>
              <li><a href="#about">Vibe & Ambience</a></li>
              <li><a href="#work-chill">Work Spaces</a></li>
              <li><a href="#menu">Our Menu</a></li>
              <li><a href="#gallery">Photo Gallery</a></li>
              <li><a href="#reviews">Visitor Reviews</a></li>
            </ul>
          </div>

          {/* Action links */}
          <div className="footer-links">
            <h4>reservations</h4>
            <ul>
              <li><a href="javascript:void(0)" onClick={onOpenBooking}>Book a Table</a></li>
              <li><a href="https://drive.google.com/file/d/19THX08g8M10IoIYt5-_XUat-_j77WTzd/view?usp=drivesdk" target="_blank" rel="noreferrer">Menu PDF (Google Drive)</a></li>
              <li><a href="https://www.google.com/maps/search/?api=1&query=Cafe+Meraki,+Sarojini+Naidu+Marg,+Alka+Puri+Colony,+Prayagraj,+Uttar+Pradesh" target="_blank" rel="noreferrer">Directions (Google Maps)</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-copyright">
          &copy; 2026 Cafe Meraki Prayagraj. Designed by BrandVerse Studio. All Rights Reserved.
        </div>
      </footer>
    </>
  );
};
