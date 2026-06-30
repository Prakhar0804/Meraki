import React, { useState, useEffect } from 'react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [confirmedDetails, setConfirmedDetails] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      const today = new Date().toISOString().split('T')[0];
      setDate(today);
      setSuccess(false);
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, date, time, guests }),
      });

      const result = await response.json();

      if (response.ok) {
        setConfirmedDetails(result.reservation);
        setSuccess(true);
      } else {
        setError(result.error || 'Failed to submit reservation');
      }
    } catch (err) {
      console.error(err);
      setError('Network connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setName('');
      setEmail('');
      setGuests('2');
      setTime('');
      setSuccess(false);
      setError(null);
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(44, 34, 30, 0.6);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .modal-card {
          background-color: var(--color-primary);
          border-radius: 20px;
          width: 100%;
          max-width: 500px;
          box-shadow: 10px 10px 0px var(--color-secondary);
          border: 3px solid var(--color-secondary);
          overflow: hidden;
          animation: modalOpen 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes modalOpen {
          from {
            transform: translateY(30px) scale(0.95);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }

        .modal-header {
          background-color: var(--color-secondary);
          color: var(--color-white);
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2.5px solid var(--color-secondary);
        }

        .modal-header h3 {
          color: var(--color-white);
          margin-bottom: 0;
          font-family: var(--font-display);
          font-size: 1.5rem;
        }

        .modal-close {
          background: var(--color-primary);
          border: 2px solid var(--color-secondary);
          color: var(--color-secondary);
          font-size: 1.25rem;
          cursor: pointer;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
          box-shadow: 2px 2px 0px var(--color-secondary);
        }

        .modal-close:hover {
          transform: translate(-1px, -1px);
          box-shadow: 3px 3px 0px var(--color-secondary);
          background-color: var(--color-accent);
        }

        .modal-body {
          padding: 2.25rem;
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-label {
          display: block;
          font-size: 0.88rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: var(--color-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .form-control {
          width: 100%;
          padding: 0.8rem 1.1rem;
          border-radius: 8px;
          border: 2px solid var(--color-secondary);
          font-family: var(--font-body);
          font-weight: 500;
          background-color: var(--color-white);
          color: var(--color-secondary);
          font-size: 0.95rem;
          transition: var(--transition-fast);
          box-shadow: 3px 3px 0px rgba(44, 34, 30, 0.15);
        }

        .form-control:focus {
          outline: none;
          box-shadow: 3px 3px 0px var(--color-accent);
        }

        .booking-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        .booking-success-message {
          display: flex;
          text-align: center;
          flex-direction: column;
          gap: 1.25rem;
          padding: 1rem 0;
          align-items: center;
        }

        .booking-success-message h4 {
          font-family: var(--font-display);
          font-size: 1.75rem;
          color: var(--color-secondary);
        }

        .success-badge {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background-color: #FFF3EB;
          border: 2px solid #994106;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #994106;
          box-shadow: 4px 4px 0px #994106;
        }

        .error-message {
          color: #b91c1c;
          background-color: #fef2f2;
          border: 2px solid #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          margin-bottom: 1.25rem;
          font-size: 0.9rem;
          font-weight: 600;
        }
      `}</style>

      <div className="modal-overlay" onClick={handleClose}>
        <div className="modal-card" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Book a Table</h3>
            <button className="modal-close" onClick={handleClose}>&times;</button>
          </div>
          <div className="modal-body">
            {!success ? (
              <form onSubmit={handleSubmit}>
                {error && <div className="error-message">{error}</div>}
                
                <div className="form-group">
                  <label className="form-label" htmlFor="book-name">Name</label>
                  <input 
                    type="text" 
                    id="book-name" 
                    className="form-control" 
                    placeholder="Your Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="book-email">Email Address</label>
                  <input 
                    type="email" 
                    id="book-email" 
                    className="form-control" 
                    placeholder="name@domain.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
                
                <div className="booking-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-date">Date</label>
                    <input 
                      type="date" 
                      id="book-date" 
                      className="form-control" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-time">Time</label>
                    <select 
                      id="book-time" 
                      className="form-control" 
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                    >
                      <option value="">Select Time</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="17:00">05:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                      <option value="19:00">07:00 PM</option>
                      <option value="20:00">08:00 PM</option>
                      <option value="21:00">09:00 PM</option>
                      <option value="22:00">10:00 PM</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="book-guests">Guests</label>
                  <select 
                    id="book-guests" 
                    className="form-control" 
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    required
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5-8">5-8 People</option>
                    <option value="8+">Large Group (8+)</option>
                  </select>
                </div>
                
                <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
                  <button type="submit" className="btn-tactile" style={{ width: '100%' }} disabled={loading}>
                    {loading ? 'Confirming...' : 'Confirm Reservation'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="booking-success-message">
                <div className="success-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4>Confirmed!</h4>
                <p style={{ marginBottom: 0 }}>
                  Thank you, <span style={{ fontWeight: 700 }}>{confirmedDetails?.name}</span>. Your table booking for <span style={{ fontWeight: 700 }}>{confirmedDetails?.guests} guests</span> on <span style={{ fontWeight: 700 }}>{confirmedDetails?.date} at {confirmedDetails?.time} PM</span> is logged.
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                  A calendar invite and receipt details have been sent to your email.
                </p>
                <button className="btn-tactile btn-tactile-secondary" onClick={handleClose} style={{ marginTop: '1rem', width: '100%' }}>Close Window</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
