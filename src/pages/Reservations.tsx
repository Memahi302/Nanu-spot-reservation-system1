import React, { useState } from 'react';
import './Reservations.css';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { useStore } from '../store/store';

export const Reservations: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    tableType: 'table' as 'table' | 'lounge',
    specialRequest: '',
  });

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const { addReservation } = useStore();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      setModalMessage('Please fill in all required fields');
      setShowModal(true);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setModalMessage('Please enter a valid email address');
      setShowModal(true);
      return;
    }

    // Add reservation
    addReservation({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      tableType: formData.tableType,
      specialRequest: formData.specialRequest,
    });

    setModalMessage(`✓ Reservation confirmed!\n\nThank you ${formData.name}. A confirmation email has been sent to ${formData.email}. We look forward to your visit!`);
    setShowModal(true);

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: 2,
      tableType: 'table',
      specialRequest: '',
    });
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="reservations-page">
      {/* Hero */}
      <section className="reservations-hero">
        <div className="reservations-hero-content slide-in-down">
          <h1>Make a Reservation</h1>
          <p>Book your perfect dining experience</p>
        </div>
      </section>

      {/* Form Section */}
      <section className="reservations-content">
        <div className="reservations-container">
          <div className="form-wrapper slide-in-up">
            <h2>Reserve Your Table</h2>
            <form onSubmit={handleSubmit} className="reservation-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="date">Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={minDate}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">Time *</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="guests">Number of Guests *</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} Guest{num !== 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="tableType">Seating Type *</label>
                  <select
                    id="tableType"
                    name="tableType"
                    value={formData.tableType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="table">Dining Table</option>
                    <option value="lounge">Lounge Seating</option>
                  </select>
                </div>
              </div>

              <div className="form-group form-group-full">
                <label htmlFor="specialRequest">Special Requests</label>
                <textarea
                  id="specialRequest"
                  name="specialRequest"
                  value={formData.specialRequest}
                  onChange={handleInputChange}
                  placeholder="e.g., Celebration dinner, dietary preferences, special occasion..."
                  rows={4}
                />
              </div>

              <Button type="submit" size="large" className="submit-btn">
                Confirm Reservation
              </Button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="reservations-info slide-in-left">
            <div className="info-card">
              <h3>📍 Location</h3>
              <p>123 Luxury Avenue, Downtown</p>
            </div>
            <div className="info-card">
              <h3>🕐 Operating Hours</h3>
              <p>
                <strong>Mon-Thu:</strong> 5:00 PM - 11:00 PM<br />
                <strong>Fri-Sat:</strong> 5:00 PM - 1:00 AM<br />
                <strong>Sun:</strong> 5:00 PM - 10:00 PM
              </p>
            </div>
            <div className="info-card">
              <h3>💬 Contact Us</h3>
              <p>
                <strong>Phone:</strong> +1 (555) 123-4567<br />
                <strong>Email:</strong> reservations@nanusspot.com
              </p>
            </div>
            <div className="info-card">
              <h3>✓ Confirmation</h3>
              <p>
                You'll receive a confirmation email immediately after booking. Please arrive 10 minutes before your reservation time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={modalMessage.includes('✓') ? 'Success' : 'Reservation Details'}
        size="medium"
      >
        <div className="modal-message">
          {modalMessage.split('\n').map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
        {modalMessage.includes('✓') && (
          <Button variant="primary" size="medium" onClick={() => setShowModal(false)} style={{ marginTop: '1rem', width: '100%' }}>
            Close
          </Button>
        )}
      </Modal>
    </div>
  );
};
