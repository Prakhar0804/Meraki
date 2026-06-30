import React from 'react';

export const WorkChill: React.FC = () => {
  return (
    <>
      <style>{`
        .work-chill-section {
          background-color: #FAF6F0;
          border-top: 2.5px solid var(--color-secondary);
          position: relative;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
          margin-top: 4rem;
        }

        .feature-card {
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          border-radius: 16px;
          padding: 2.5rem 2rem;
          box-shadow: 5px 5px 0px var(--color-secondary);
          transition: var(--transition-smooth);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.25rem;
        }

        .feature-card:hover {
          transform: translate(-3px, -3px) rotate(-0.5deg);
          box-shadow: 8px 8px 0px var(--color-accent);
        }

        .feature-icon-box {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          border: 2px solid var(--color-secondary);
          background-color: #FFF3EB;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-secondary);
          box-shadow: 2px 2px 0px var(--color-secondary);
          transition: var(--transition-smooth);
        }

        .feature-card:hover .feature-icon-box {
          background-color: var(--color-accent);
          transform: rotate(-10deg);
        }

        .feature-card h3 {
          font-size: 1.25rem;
          font-family: var(--font-display);
          font-weight: 600;
          margin-bottom: 0;
        }

        .feature-card p {
          font-size: 0.95rem;
          margin-bottom: 0;
          line-height: 1.5;
        }

        .work-showcase-row {
          margin-top: 6.5rem;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 5rem;
          align-items: center;
        }

        .work-showcase-text h3 {
          font-size: 2rem;
          margin-bottom: 1.25rem;
        }

        .work-showcase-polaroid {
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          padding: 1rem 1rem 2.25rem;
          border-radius: 16px;
          box-shadow: 8px 8px 0px var(--color-secondary);
          transform: rotate(-1.8deg);
          transition: var(--transition-smooth);
        }

        .work-showcase-polaroid img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          border: 2px solid var(--color-secondary);
          border-radius: 8px;
        }

        .work-showcase-polaroid:hover {
          transform: rotate(0deg) scale(1.03);
          box-shadow: 12px 12px 0px var(--color-accent);
        }

        .work-polaroid-caption {
          text-align: center;
          margin-top: 1rem;
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--color-secondary);
        }

        @media (max-width: 992px) {
          .features-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .work-showcase-row {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .work-showcase-polaroid {
            max-width: 480px;
            margin: 0 auto;
            order: -1;
          }
        }
      `}</style>

      <section className="section-padding work-chill-section" id="work-chill">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h2>
              <span className="heading-highlight">built for comfort.</span>
            </h2>
            <p style={{ marginTop: '0.5rem' }}>We mix premium workspace features with custom-curated dining comforts to help you stay productive.</p>
          </div>

          {/* Cards Row */}
          <div className="features-grid">
            {/* Wi-Fi */}
            <div className="feature-card">
              <div className="feature-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 14a5 5 0 018 0M5 10a9 9 0 0114 0M2 6a15 15 0 0120 0" />
                </svg>
              </div>
              <h3>Free High-Speed Wi-Fi</h3>
              <p>Work uninterrupted with dedicated optical fiber connections and accessible electrical points adjacent to solo-dining tables.</p>
            </div>

            {/* Quiet Vibe */}
            <div className="feature-card">
              <div className="feature-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              </div>
              <h3>Noise-Free Cozy Vibe</h3>
              <p>Escape the high-street noise. Savor calming interior wall colors, soft ambient lighting, and instrumental background playlists.</p>
            </div>

            {/* Spaces */}
            <div className="feature-card">
              <div className="feature-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3>Dedicated Sitting Options</h3>
              <p>Choose between quiet tables for independent work sessions, cozy corners for reading, or large tables for team check-ins.</p>
            </div>
          </div>

          {/* Lower Showcase Row */}
          <div className="work-showcase-row">
            <div className="work-showcase-text">
              <h3>Unwind, Re-energize & Create</h3>
              <p>
                Cafe Meraki provides the perfect backdrop to let ideas flow. Pair your notebook sessions with our premium super berry smoothie bowls or signature blended cold brews. Our Civil Lines cafe is an upscale neighborhood spot that balances work and rest beautifully.
              </p>
              <a href="#menu" className="btn-tactile" style={{ marginTop: '1rem' }}>
                Check Menu Cards
              </a>
            </div>

            <div className="work-showcase-polaroid-wrapper">
              <div className="work-showcase-polaroid">
                <img src="/cafe image 3.png" alt="Comfortable laptop session seating" />
                <div className="work-polaroid-caption">💻 Focused laptop sessions welcome</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
