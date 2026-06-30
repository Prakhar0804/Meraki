import React, { useState } from 'react';

export const Gallery: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const images = [
    { src: '/extracted_images/image2.png', caption: '🌿 Cozy Reading Nook', tilt: '-1.5deg' },
    { src: '/extracted_images/image3.png', caption: '✨ Aesthetic Corner decor', tilt: '2deg' },
    { src: '/extracted_images/image4.png', caption: '☕ Artisanal Pour Over', tilt: '-2deg' },
    { src: '/extracted_images/image5.png', caption: '🧊 Perfect Shakerato', tilt: '1.5deg' },
    { src: '/extracted_images/image8.png', caption: '🍝 Creamy Alfredo Pasta', tilt: '-1deg' },
    { src: '/extracted_images/image10.png', caption: '🔥 Sizzling Paneer Steak', tilt: '2.5deg' },
    { src: '/extracted_images/image12.png', caption: '🌮 Zesty Mexican Platter', tilt: '-2deg' },
    { src: '/extracted_images/image15.png', caption: '🍓 Healthy Berry Bowl', tilt: '1deg' }
  ];

  const openLightbox = (src: string) => {
    setActiveImage(src);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActiveImage(null);
    document.body.style.overflow = '';
  };

  return (
    <>
      <style>{`
        .gallery-section {
          background-color: var(--color-white);
          border-top: 2.5px solid var(--color-secondary);
          border-bottom: 2.5px solid var(--color-secondary);
          overflow: hidden;
          position: relative;
        }

        .gallery-header {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 4.5rem;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2.5rem 2rem;
          padding: 1rem 0;
        }

        .polaroid-card {
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          padding: 1rem 1rem 2rem;
          border-radius: 12px;
          box-shadow: 6px 6px 0px var(--color-secondary);
          cursor: pointer;
          transition: var(--transition-smooth);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .polaroid-img-box {
          width: 100%;
          aspect-ratio: 1 / 1;
          border: 2px solid var(--color-secondary);
          border-radius: 6px;
          overflow: hidden;
          background-color: var(--color-primary);
        }

        .polaroid-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition-smooth);
        }

        .polaroid-caption {
          margin-top: 1.25rem;
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--color-secondary);
          text-align: center;
          white-space: nowrap;
        }

        /* Hover interaction: straightens and lifts card */
        .polaroid-card:hover {
          transform: rotate(0deg) scale(1.05) translateY(-5px) !important;
          box-shadow: 10px 10px 0px var(--color-accent);
          z-index: 10;
        }

        .polaroid-card:hover .polaroid-img-box img {
          transform: scale(1.06);
        }

        /* Lightbox modal styles */
        .lightbox {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(44, 34, 30, 0.95);
          z-index: 2000;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          backdrop-filter: blur(10px);
        }

        .lightbox.active {
          display: flex;
        }

        .lightbox-close {
          position: absolute;
          top: 2rem;
          right: 2rem;
          background: var(--color-white);
          border: 2px solid var(--color-secondary);
          color: var(--color-secondary);
          font-size: 1.5rem;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
          box-shadow: 3px 3px 0px var(--color-secondary);
        }

        .lightbox-close:hover {
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px var(--color-secondary);
          background-color: var(--color-accent);
        }

        .lightbox-img-frame {
          background-color: var(--color-white);
          border: 3px solid var(--color-secondary);
          padding: 1.5rem 1.5rem 3rem;
          border-radius: 16px;
          box-shadow: 12px 12px 0px var(--color-accent);
          max-width: 90%;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: zoomIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .lightbox-img {
          max-width: 100%;
          max-height: 60vh;
          object-fit: contain;
          border: 2px solid var(--color-secondary);
          border-radius: 8px;
        }

        @keyframes zoomIn {
          from {
            transform: scale(0.9) rotate(-2deg);
            opacity: 0;
          }
          to {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        @media (max-width: 1200px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
            max-width: 320px;
            margin: 0 auto;
          }
        }
      `}</style>

      <section className="section-padding gallery-section" id="gallery">
        <div className="container">
          <div className="gallery-header">
            <h2>
              <span className="heading-highlight">meraki scrapbook.</span>
            </h2>
            <p>Step inside our cozy Prayagraj home. Snapshot updates of our calming interiors, focused work seats, and premium craft bites.</p>
          </div>

          <div className="gallery-grid">
            {images.map((item, index) => (
              <div 
                key={index} 
                className="polaroid-card" 
                onClick={() => openLightbox(item.src)}
                style={{ transform: `rotate(${item.tilt})` }}
              >
                <div className="polaroid-img-box">
                  <img src={item.src} alt={item.caption} />
                </div>
                <div className="polaroid-caption">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal Window */}
      <div className={`lightbox ${activeImage ? 'active' : ''}`} onClick={closeLightbox}>
        <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
        {activeImage && (
          <div className="lightbox-img-frame" onClick={(e) => e.stopPropagation()}>
            <img className="lightbox-img" src={activeImage} alt="Enlarged scrapbook photo" />
            <div className="polaroid-caption" style={{ marginTop: '1.5rem', fontSize: '1.25rem' }}>
              {images.find(img => img.src === activeImage)?.caption}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
