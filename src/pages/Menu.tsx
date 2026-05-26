import React, { useState } from 'react';
import './Menu.css';
import { useStore, MenuItem } from '../store/store';
import { Card } from '../components/Card';

export const Menu: React.FC = () => {
  const { getMenuByCategory } = useStore();
  const [activeCategory, setActiveCategory] = useState<'appetizers' | 'mains' | 'desserts' | 'drinks'>('mains');

  const categories = [
    { id: 'appetizers', label: 'Appetizers' },
    { id: 'mains', label: 'Main Courses' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Drinks' },
  ] as const;

  const menuItems = getMenuByCategory(activeCategory);

  return (
    <div className="menu-page">
      {/* Hero */}
      <section className="menu-hero">
        <div className="menu-hero-content slide-in-down">
          <h1>Our Menu</h1>
          <p>Exquisitely crafted dishes from our award-winning chefs</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="menu-content">
        <div className="menu-container">
          <div className="category-filter">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id as any)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="menu-grid">
            {menuItems.map((item) => (
              <Card key={item.id} className="menu-card slide-in-up">
                <div className="menu-item-image">
                  <img src={item.image} alt={item.name} />
                  {!item.available && <div className="unavailable-badge">Unavailable</div>}
                </div>
                <div className="menu-item-content">
                  <h3>{item.name}</h3>
                  <p className="menu-item-description">{item.description}</p>
                  <div className="menu-item-footer">
                    <span className="price">${item.price}</span>
                    {item.available && <span className="available-badge">Available</span>}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {menuItems.length === 0 && (
            <div className="no-items">
              <p>No items available in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="menu-info section-padding">
        <div className="menu-container">
          <div className="info-grid">
            <div className="info-card slide-in-left">
              <h3>🌾 Seasonal Ingredients</h3>
              <p>We source only the finest seasonal ingredients to ensure freshness and quality</p>
            </div>
            <div className="info-card slide-in-up">
              <h3>👨‍🍳 Expert Preparation</h3>
              <p>Each dish is prepared with precision and care by our experienced culinary team</p>
            </div>
            <div className="info-card slide-in-right">
              <h3>🍷 Wine Pairing</h3>
              <p>Our sommeliers can recommend perfect wine pairings for your meal</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
