import React, { useState } from 'react';
import './Reviews.css';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
}

const sampleReviews: Review[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    rating: 5,
    date: 'May 2026',
    text: 'Absolutely exceptional dining experience. The attention to detail is unmatched. Every dish was a masterpiece, and the service was impeccable. Will definitely return!',
  },
  {
    id: 2,
    name: 'James Richardson',
    rating: 5,
    date: 'April 2026',
    text: 'Nanu\'s Spot is a gem. The ambiance is sophisticated and the food is outstanding. Our celebration dinner was truly memorable. Highly recommended!',
  },
  {
    id: 3,
    name: 'Emily Chen',
    rating: 5,
    date: 'April 2026',
    text: 'Stunning venue with incredible food. The chefs clearly put passion into every plate. The wine pairing suggestions were spot on. A luxury experience worth every penny.',
  },
  {
    id: 4,
    name: 'Michael Anderson',
    rating: 5,
    date: 'March 2026',
    text: 'Finally found the perfect place for special occasions. The lounge area is elegant and the menu is diverse. Staff was attentive without being intrusive. Perfect!',
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    rating: 5,
    date: 'March 2026',
    text: 'Outstanding experience from start to finish. The presentation of each course was artistic, and the flavors were exquisite. Definitely a must-visit destination.',
  },
  {
    id: 6,
    name: 'David Harris',
    rating: 5,
    date: 'February 2026',
    text: 'Premium quality in every aspect. The beef wellington was cooked to perfection, and the chocolate lava cake was divine. Worth traveling for this restaurant.',
  },
];

export const Reviews: React.FC = () => {
  const [displayCount, setDisplayCount] = useState(3);

  const averageRating = (
    sampleReviews.reduce((sum, review) => sum + review.rating, 0) / sampleReviews.length
  ).toFixed(1);

  return (
    <div className="reviews-page">
      {/* Hero */}
      <section className="reviews-hero">
        <div className="reviews-hero-content slide-in-down">
          <h1>Customer Reviews</h1>
          <p>See what our guests are saying</p>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="rating-summary">
        <div className="rating-container">
          <div className="rating-display">
            <div className="rating-stars">
              {'⭐'.repeat(5)}
            </div>
            <p className="rating-value">{averageRating}</p>
            <p className="rating-count">Based on {sampleReviews.length} reviews</p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="reviews-content">
        <div className="reviews-container">
          <div className="reviews-grid">
            {sampleReviews.slice(0, displayCount).map((review, index) => (
              <Card key={review.id} className={`review-card slide-in-up`}>
                <div className="review-header">
                  <div>
                    <h3>{review.name}</h3>
                    <p className="review-date">{review.date}</p>
                  </div>
                  <div className="review-stars">
                    {'⭐'.repeat(review.rating)}
                  </div>
                </div>
                <p className="review-text">{review.text}</p>
              </Card>
            ))}
          </div>

          {displayCount < sampleReviews.length && (
            <div className="load-more-container">
              <Button
                variant="secondary"
                size="medium"
                onClick={() => setDisplayCount((prev) => prev + 3)}
              >
                Load More Reviews
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="reviews-cta section-padding">
        <div className="reviews-cta-content slide-in-up">
          <h2>Share Your Experience</h2>
          <p>Had a wonderful time at Nanu's Spot? We'd love to hear from you!</p>
          <Button variant="primary" size="large">
            Leave a Review
          </Button>
        </div>
      </section>
    </div>
  );
};
