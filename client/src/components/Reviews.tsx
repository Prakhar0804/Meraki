import React, { useState, useEffect, useCallback } from 'react';

interface Review {
  name: string;
  rating: number;
  text: string;
  meta: string;
}

export const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews: Review[] = [
    {
      name: "Yuvraj Singh",
      rating: 5,
      text: "Cafe Meraki offers a truly amazing and calming atmosphere. It’s the kind of place where you can relax, enjoy peace, and escape the usual noise of busy spots. Their white sauce pasta is absolutely delicious and a must-try!",
      meta: "Local Guide • 84 photos"
    },
    {
      name: "Ishita Patel",
      rating: 5,
      text: "Best cafe for a casual hangout. In frame : hot chocolate, cappuccino, veg bruschetta, paneer steak. The food is absolutely amazing here!",
      meta: "Local Guide • 3 months ago"
    },
    {
      name: "S Paul",
      rating: 5,
      text: "A good coffee house, the layout is good with decent menu. The staff is polite and helpful. The wall paint, interior deco, lighting and music ensures one has a decent time. I really enjoy their coffee and croissants.",
      meta: "Local Guide • 207 photos"
    }
  ];

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  useEffect(() => {
    const interval = setInterval(nextReview, 6000);
    return () => clearInterval(interval);
  }, [nextReview]);

  const jumpToReview = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <style>{`
        .reviews-section {
          background-color: var(--color-primary);
          border-top: 2.5px solid var(--color-secondary);
        }

        .reviews-header {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 4rem;
        }

        .reviews-container-card {
          max-width: 750px;
          margin: 0 auto;
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          border-radius: 20px;
          box-shadow: 8px 8px 0px var(--color-secondary);
          padding: 3rem 2rem;
          position: relative;
          overflow: hidden;
          transition: var(--transition-smooth);
        }

        .reviews-container-card:hover {
          transform: translateY(-2px);
          box-shadow: 10px 10px 0px var(--color-accent);
        }

        .reviews-quote-icon {
          position: absolute;
          top: 1.5rem;
          left: 2rem;
          color: rgba(212, 163, 115, 0.25);
          z-index: 1;
        }

        .reviews-carousel-window {
          position: relative;
          z-index: 2;
          overflow: hidden;
          width: 100%;
        }

        .reviews-carousel-track {
          display: flex;
          transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .review-slide {
          flex: 0 0 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 1rem;
        }

        .review-rating {
          display: flex;
          gap: 4px;
          color: var(--color-accent);
          margin-bottom: 1.5rem;
        }

        .review-text {
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 1.25rem;
          color: var(--color-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .review-author {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 1.15rem;
          color: var(--color-secondary);
          letter-spacing: -0.01em;
        }

        .review-author-meta {
          font-size: 0.85rem;
          color: var(--color-muted);
          margin-top: 0.25rem;
        }

        .reviews-dots {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 2.5rem;
        }

        .reviews-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: var(--color-white);
          border: 2px solid var(--color-secondary);
          cursor: pointer;
          transition: var(--transition-fast);
          box-shadow: 1.5px 1.5px 0px var(--color-secondary);
        }

        .reviews-dot.active {
          background-color: var(--color-accent);
          transform: scale(1.2);
          box-shadow: none;
        }

        @media (max-width: 480px) {
          .review-text {
            font-size: 1.1rem;
          }
          .reviews-container-card {
            padding: 2rem 1rem;
          }
        }
      `}</style>

      <section className="section-padding reviews-section" id="reviews">
        <div className="container">
          <div className="reviews-header">
            <h2>
              <span className="heading-highlight">guest stories.</span>
            </h2>
            <p style={{ marginTop: '0.5rem' }}>We take pride in creating great experiences. Read what local guides and coffee lovers are writing about Cafe Meraki.</p>
          </div>

          <div className="reviews-container-card">
            {/* Quote SVG */}
            <div className="reviews-quote-icon">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.748-9.762 9-10.961l.568 1.087c-3.18 1.603-5.263 4.02-5.498 7.25h5.498v10.015h-9.568zm-14 0v-7.391c0-5.704 3.748-9.762 9-10.961l.568 1.087c-3.18 1.603-5.263 4.02-5.498 7.25h5.498v10.015h-9.568z"/>
              </svg>
            </div>

            <div className="reviews-carousel-window">
              <div className="reviews-carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {reviews.map((review, idx) => (
                  <div key={idx} className="review-slide">
                    <div className="review-rating">
                      {Array.from({ length: review.rating }).map((_, rIdx) => (
                        <svg key={rIdx} xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                    <p className="review-text">"{review.text}"</p>
                    <span className="review-author">{review.name}</span>
                    <span className="review-author-meta">{review.meta}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reviews-dots">
              {reviews.map((_, idx) => (
                <button 
                  key={idx} 
                  className={`reviews-dot ${idx === currentIndex ? 'active' : ''}`} 
                  onClick={() => jumpToReview(idx)}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
