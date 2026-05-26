import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Nanu's Spot</h3>
          <p>
            A luxury dining destination offering exquisite cuisine and sophisticated ambiance.
            Experience fine dining and premium lounge services in an elegant setting.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/reservations">Reservations</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Operating Hours</h3>
          <p>
            <strong>Monday - Thursday:</strong><br />
            5:00 PM - 11:00 PM
          </p>
          <p>
            <strong>Friday - Saturday:</strong><br />
            5:00 PM - 1:00 AM
          </p>
          <p>
            <strong>Sunday:</strong><br />
            5:00 PM - 10:00 PM
          </p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>
            📍 123 Luxury Avenue, Downtown<br />
            📞 +1 (555) 123-4567<br />
            📧 info@nanusspot.com
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Nanu's Spot. All rights reserved.</p>
        <p>Designed with <span className="gold-text">✦</span> for luxury dining</p>
      </div>
    </footer>
  );
};
