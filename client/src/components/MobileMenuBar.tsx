import React from 'react';

export const MobileMenuBar: React.FC = () => {
  return (
    <>
      <style>{`
        .mobile-action-bar {
          display: none;
          position: fixed;
          bottom: 15px;
          left: 5%;
          width: 90%;
          z-index: 1000;
          height: 65px;
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          box-shadow: 4px 4px 0px var(--color-secondary);
          border-radius: 40px;
          grid-template-columns: repeat(3, 1fr);
          backdrop-filter: blur(10px);
          overflow: hidden;
        }

        .mobile-action-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.2rem;
          color: var(--color-secondary);
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          border-right: 2px solid var(--color-secondary);
          transition: var(--transition-fast);
        }

        .mobile-action-btn:last-child {
          border-right: none;
        }

        .mobile-action-btn:hover, .mobile-action-btn:active {
          background-color: rgba(212, 163, 115, 0.15);
          color: var(--color-accent);
        }

        .mobile-action-btn svg {
          color: var(--color-accent);
        }

        @media (max-width: 768px) {
          .mobile-action-bar {
            display: grid;
          }
        }
      `}</style>

      <div className="mobile-action-bar">
        <a href="tel:+917348058394" className="mobile-action-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>Call</span>
        </a>
        <a href="https://www.google.com/maps/search/?api=1&query=Cafe+Meraki,+Sarojini+Naidu+Marg,+Alka+Puri+Colony,+Prayagraj,+Uttar+Pradesh" className="mobile-action-btn" target="_blank" rel="noreferrer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Route</span>
        </a>
        <a href="https://drive.google.com/file/d/19THX08g8M10IoIYt5-_XUat-_j77WTzd/view?usp=drivesdk" className="mobile-action-btn" target="_blank" rel="noreferrer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Menu</span>
        </a>
      </div>
    </>
  );
};
