import React from 'react';

export const Info: React.FC = () => {
  return (
    <>
      <style>{`
        .info-section {
          background-color: var(--color-primary);
          border-top: 2.5px solid var(--color-secondary);
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4.5rem;
          align-items: start;
        }

        .info-card {
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          border-radius: 20px;
          padding: 3rem;
          box-shadow: 8px 8px 0px var(--color-secondary);
          display: flex;
          flex-direction: column;
          gap: 2.25rem;
          transition: var(--transition-smooth);
        }

        .info-card:hover {
          transform: translateY(-2px);
          box-shadow: 10px 10px 0px var(--color-accent);
        }

        .info-row {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
        }

        .info-row .icon-circle {
          flex-shrink: 0;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid var(--color-secondary);
          background-color: #FFF3EB;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-secondary);
          box-shadow: 2px 2px 0px var(--color-secondary);
        }

        .info-row-content h3 {
          font-size: 1.2rem;
          font-family: var(--font-display);
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--color-secondary);
        }

        .info-row-content p {
          font-size: 0.98rem;
          margin-bottom: 0;
          color: var(--color-muted);
          line-height: 1.5;
        }

        .map-wrapper {
          border-radius: 20px;
          overflow: hidden;
          border: 2.5px solid var(--color-secondary);
          box-shadow: 8px 8px 0px var(--color-accent);
          height: 100%;
          background-color: var(--color-white);
          display: flex;
          flex-direction: column;
          padding: 2.5rem;
          transition: var(--transition-smooth);
        }

        .map-wrapper:hover {
          transform: translateY(-2px);
          box-shadow: 10px 10px 0px var(--color-secondary);
        }

        .map-header {
          position: relative;
          z-index: 2;
        }

        .map-iframe-container {
          border: 2px solid var(--color-secondary);
          border-radius: 12px;
          overflow: hidden;
          flex-grow: 1;
          min-height: 280px;
          position: relative;
          box-shadow: inset 0 0 10px rgba(0,0,0,0.05);
        }

        .map-footer {
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .trust-badges {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-top: 2rem;
        }

        .trust-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 1rem;
          border-radius: 50px;
          background-color: var(--color-primary);
          border: 2px solid var(--color-secondary);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--color-secondary);
          box-shadow: 2px 2px 0px var(--color-secondary);
        }

        @media (max-width: 992px) {
          .info-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .map-wrapper {
            min-height: 420px;
          }
        }

        @media (max-width: 480px) {
          .info-card {
            padding: 2rem 1.5rem;
          }
          .map-wrapper {
            padding: 1.5rem;
            min-height: 420px;
          }
        }
      `}</style>

      <section className="section-padding info-section" id="info">
        <div className="container info-grid">
          {/* Left Side: Map Visual */}
          <div className="map-wrapper">
            <div className="map-header">
              <h2>
                <span className="heading-highlight">our location.</span>
              </h2>
              <p style={{ color: 'var(--color-muted)', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                Find us in the high-street region of Civil Lines, Allahabad (Near AG Office). Parking options are available.
              </p>
            </div>
            
            <div className="map-iframe-container">
              <iframe 
                src="https://maps.google.com/maps?q=Cafe%20Meraki,%20Civil%20Lines,%20Prayagraj&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Cafe Meraki Google Maps Location"
              ></iframe>
            </div>

            <div className="map-footer" style={{ marginTop: '1.5rem' }}>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Cafe+Meraki,+Sarojini+Naidu+Marg,+Alka+Puri+Colony,+Prayagraj,+Uttar+Pradesh" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-tactile" 
                style={{ width: '100%' }}
              >
                Directions on Google Maps
              </a>
            </div>
          </div>

          {/* Right Side: Info Card */}
          <div className="info-card">
            {/* Row 1: Address */}
            <div className="info-row">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="info-row-content">
                <h3>Address</h3>
                <p>18C/28A, Sarojini Naidu Marg, Alka Puri Colony, Civil Lines, Near AG Office, Prayagraj, Uttar Pradesh 211001</p>
              </div>
            </div>

            {/* Row 2: Hours */}
            <div className="info-row">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="info-row-content">
                <h3>Hours</h3>
                <p>Monday – Sunday<br />12:00 PM – 11:00 PM</p>
              </div>
            </div>

            {/* Row 3: Contact */}
            <div className="info-row">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="info-row-content">
                <h3>Contact</h3>
                <p>Phone: <a href="tel:+917348058394" style={{ color: 'var(--color-accent)', fontWeight: 700 }}>073480 58394</a></p>
              </div>
            </div>

            {/* Row 4: Pricing */}
            <div className="info-row">
              <div className="icon-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="info-row-content">
                <h3>Pricing</h3>
                <p>₹200 – ₹600 per person</p>
              </div>
            </div>

            {/* Badges footer */}
            <div className="trust-badges">
              <div className="trust-badge">♿ Wheelchair Accessible</div>
              <div className="trust-badge">📶 Free Wi-Fi</div>
              <div className="trust-badge">🚗 Ample Parking</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
