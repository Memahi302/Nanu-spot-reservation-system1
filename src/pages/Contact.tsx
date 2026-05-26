import React, { useState } from 'react';
import './Contact.css';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Card } from '../components/Card';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [showModal, setShowModal] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }

    console.log('Contact form submitted:', formData);
    setShowModal(true);

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content slide-in-down">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-content">
        <div className="contact-container">
          {/* Info Cards */}
          <div className="contact-info-section slide-in-left">
            <h2>Get in Touch</h2>

            <div className="contact-info-grid">
              <Card className="contact-info-card">
                <div className="info-icon">📍</div>
                <h3>Location</h3>
                <p>
                  123 Luxury Avenue<br />
                  Downtown District<br />
                  Metropolitan City, ST 12345
                </p>
              </Card>

              <Card className="contact-info-card">
                <div className="info-icon">📞</div>
                <h3>Phone</h3>
                <p>
                  <strong>Reservations:</strong><br />
                  +1 (555) 123-4567<br />
                  <strong>General Inquiries:</strong><br />
                  +1 (555) 123-4568
                </p>
              </Card>

              <Card className="contact-info-card">
                <div className="info-icon">📧</div>
                <h3>Email</h3>
                <p>
                  <strong>Reservations:</strong><br />
                  reservations@nanusspot.com<br />
                  <strong>Inquiries:</strong><br />
                  info@nanusspot.com
                </p>
              </Card>

              <Card className="contact-info-card">
                <div className="info-icon">🕐</div>
                <h3>Hours</h3>
                <p>
                  <strong>Mon-Thu:</strong> 5:00 PM - 11:00 PM<br />
                  <strong>Fri-Sat:</strong> 5:00 PM - 1:00 AM<br />
                  <strong>Sunday:</strong> 5:00 PM - 10:00 PM
                </p>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="contact-form slide-in-right">
            <h2>Send us a Message</h2>

            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your name"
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
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a subject</option>
                <option value="reservation">Reservation Inquiry</option>
                <option value="event">Private Event</option>
                <option value="catering">Catering Services</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group form-group-full">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us what's on your mind..."
                rows={5}
                required
              />
            </div>

            <Button type="submit" size="large" className="submit-btn">
              Send Message
            </Button>
          </form>
        </div>
      </section>

      {/* Social Section */}
      <section className="social-section section-padding">
        <div className="social-container">
          <h2>Follow Us</h2>
          <p>Stay updated with our latest events and menu creations</p>
          <div className="social-links">
            {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((social) => (
              <a key={social} href="#" className="social-link">
                {social}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Message Sent"
        size="medium"
      >
        <div className="modal-message">
          <p>✓ Thank you for reaching out!</p>
          <p>We've received your message and will get back to you as soon as possible.</p>
          <p>Expected response time: 24-48 hours</p>
          <Button
            variant="primary"
            size="medium"
            onClick={() => setShowModal(false)}
            style={{ marginTop: '1rem', width: '100%' }}
          >
            Close
          </Button>
        </div>
      </Modal>
    </div>
  );
};
