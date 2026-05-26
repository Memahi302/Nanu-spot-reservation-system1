import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const Home: React.FC = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content slide-in-up">
          <span className="hero-accent">✦ Welcome to ✦</span>
          <h1>Nanu's Spot</h1>
          <p>A Luxury Culinary Destination</p>
          <p className="hero-description">
            Experience fine dining and sophisticated lounge culture in an elegantly appointed setting
          </p>
          <div className="hero-buttons">
            <Link to="/reservations">
              <Button size="large">Reserve Your Table</Button>
            </Link>
            <Link to="/menu">
              <Button variant="outline" size="large">View Menu</Button>
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1517521271519-cd5628aa6038?w=800"
            alt="Luxury Restaurant"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="about section-padding">
        <div className="section-container">
          <div className="about-content">
            <div className="about-text slide-in-left">
              <h2>About Us</h2>
              <p>
                Nanu's Spot is a premier luxury dining destination that combines exquisite cuisine
                with an atmosphere of refined elegance. Our expertly crafted menu features seasonal
                ingredients and innovative culinary techniques.
              </p>
              <p>
                Whether you're looking for an intimate dinner, a celebration, or a sophisticated
                lounge experience, Nanu's Spot offers the perfect setting for any occasion.
              </p>
            </div>
            <div className="about-image slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1504674900152-b8b29e94345b?w=500"
                alt="Restaurant Interior"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section-padding">
        <div className="section-container">
          <h2 className="section-title">Why Choose Nanu's Spot</h2>
          <div className="features-grid">
            {[
              {
                icon: '👨‍🍳',
                title: 'Expert Chefs',
                description: 'Award-winning culinary team with international experience',
              },
              {
                icon: '🍷',
                title: 'Premium Selection',
                description: 'Curated wine and drink collection from around the world',
              },
              {
                icon: '🎭',
                title: 'Elegant Ambiance',
                description: 'Sophisticatedly designed spaces for any occasion',
              },
              {
                icon: '📍',
                title: 'Prime Location',
                description: 'Located in the heart of downtown for easy access',
              },
            ].map((feature, index) => (
              <Card key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta section-padding">
        <div className="cta-content slide-in-up">
          <h2>Ready for an Unforgettable Experience?</h2>
          <p>Reserve your table today and discover why Nanu's Spot is the destination of choice</p>
          <Link to="/reservations">
            <Button size="large">Book Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
