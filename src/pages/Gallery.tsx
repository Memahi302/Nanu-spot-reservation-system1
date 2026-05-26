import React, { useState } from 'react';
import './Gallery.css';
import { Modal } from '../components/Modal';

const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1517521271519-cd5628aa6038?w=800',
    title: 'Elegant Dining',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1504674900152-b8b29e94345b?w=800',
    title: 'Premium Ambiance',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    title: 'Culinary Excellence',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
    title: 'Luxury Lounge',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800',
    title: 'Gourmet Plating',
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1479521227236-d37fbbf39b63?w=800',
    title: 'Fine Dining Setup',
  },
];

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <div className="gallery-page">
      {/* Hero */}
      <section className="gallery-hero">
        <div className="gallery-hero-content slide-in-down">
          <h1>Gallery</h1>
          <p>Experience the luxury and elegance of Nanu's Spot</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-content">
        <div className="gallery-container">
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className={`gallery-image ${index === 0 || index === galleryImages.length - 1 ? 'featured' : ''}`}
                />
                <div className="gallery-overlay">
                  <h3>{image.title}</h3>
                  <p>Click to view</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <Modal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        title={selectedImage?.title || ''}
        size="large"
      >
        {selectedImage && (
          <div className="modal-image-container">
            <img src={selectedImage.url} alt={selectedImage.title} />
          </div>
        )}
      </Modal>
    </div>
  );
};
