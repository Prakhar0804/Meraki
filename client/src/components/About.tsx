import React from 'react';

export const About: React.FC = () => {
  return (
    <>
      <style>{`
        .about-section {
          background-color: var(--color-primary);
          position: relative;
          overflow: hidden;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 5rem;
          align-items: center;
        }

        .about-text-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .about-text-content h2 {
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        .about-quote-container {
          background-color: var(--color-white);
          border: 2px solid var(--color-secondary);
          padding: 1.75rem;
          border-radius: 12px;
          box-shadow: 4px 4px 0px var(--color-secondary);
          margin: 1.5rem 0 2rem;
          position: relative;
        }

        .about-quote-container::before {
          content: '“';
          position: absolute;
          top: -20px;
          left: 15px;
          font-family: var(--font-display);
          font-size: 4rem;
          color: var(--color-accent);
          line-height: 1;
        }

        .about-quote-text {
          font-size: 1.05rem;
          font-style: italic;
          color: var(--color-secondary);
          line-height: 1.5;
          margin-bottom: 0;
        }

        .about-gallery-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          position: relative;
        }

        .about-polaroid {
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          padding: 0.85rem 0.85rem 2rem;
          border-radius: 12px;
          box-shadow: 6px 6px 0px var(--color-secondary);
          transition: var(--transition-smooth);
        }

        .about-polaroid img {
          width: 100%;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          border: 2px solid var(--color-secondary);
          border-radius: 6px;
        }

        .about-polaroid:hover {
          transform: rotate(0deg) scale(1.04) !important;
          box-shadow: 8px 8px 0px var(--color-accent);
        }

        /* Staggered offset positions for polaroids */
        .about-polaroid-1 {
          transform: rotate(-3deg) translateY(-1rem);
        }

        .about-polaroid-2 {
          transform: rotate(2.5deg) translateY(2rem);
        }

        .about-polaroid-caption {
          text-align: center;
          margin-top: 1rem;
          font-family: var(--font-display);
          font-size: 0.95rem;
          color: var(--color-secondary);
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .about-gallery-grid {
            max-width: 500px;
            margin: 0 auto;
            order: -1;
            padding-bottom: 2rem;
          }
        }
      `}</style>

      <section className="section-padding about-section" id="about">
        <div className="container about-grid">
          {/* Left Text side */}
          <div className="about-text-content">
            <h2>
              A Calm, <span className="heading-highlight">Pinterest Vibe</span> Sanctuary Crafted for Prayagraj
            </h2>
            <div className="about-quote-container">
              <p className="about-quote-text">
                "The food was good and the Ambience was pretty and cozy, the cafe was small yet one can talk comfortably without the fear of anyone listening..."
              </p>
            </div>
            <p>
              Nestled near the AG Office in Civil Lines, Cafe Meraki serves as a calming escape from the high-street hustle. Savor premium coffee blends and fresh bites in a design curated specifically for quiet conversations and workspace productivity.
            </p>
            <p style={{ marginBottom: '2rem' }}>
              We provide dedicated laptop power points, stable high-speed internet, and cozy corner configurations to replicate the aesthetic Pinterest workspace you have always wanted.
            </p>
            <a href="#gallery" className="btn-tactile">
              Browse Scrapbook
            </a>
          </div>

          {/* Right Polaroid Stack Side */}
          <div className="about-gallery-grid">
            <div className="about-polaroid about-polaroid-1">
              <img src="/cafe image 1.png" alt="Aesthetic setup inside Cafe Meraki" />
              <div className="about-polaroid-caption">☕ Coziness at first sight</div>
            </div>
            <div className="about-polaroid about-polaroid-2">
              <img src="/cafe image 2.png" alt="Interior plants and decor highlights" />
              <div className="about-polaroid-caption">🌱 Pinterest Decor Accents</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
