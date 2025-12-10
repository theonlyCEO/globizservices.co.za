import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './StorageContainers.css';

// Image data for different container types
const containerImages = {
  standard20ft: [
    './gallery_gen/67a102e393e279aabfb6b7f00213ca60.jpg',  // Storage 1 actual image
  './gallery_gen/0184dcdd095c68e84f4f466543378aed.jpg',  // Storage 2 actual image
  './gallery_gen/05a755d8dccf3d197c3379343d210ff4.jpg',  // Storage 3 actual image
  './gallery_gen/dc5461e9c16ce40d23618fcc8cfe74ca_560x430.03773584906.jpg',  // Storage 4 actual image
  './gallery_gen/4aa7b3bb679b97a21193ddee23cf0448_530x407.jpg',  // Storage 5 actual image
  './gallery_gen/827b8aae8c6641da67759851e407d181_530x407.jpeg'   // Storage 6 actual image
  ]
};

const StorageContainers = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [],
    currentIndex: 0
  });
  const [openSpecsId, setOpenSpecsId] = useState(null);

  // Auto-rotate images for the gallery
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % containerImages.standard20ft.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Open lightbox with all images
  const openLightbox = () => {
    setLightbox({
      isOpen: true,
      images: containerImages.standard20ft,
      currentIndex: currentImageIndex
    });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, images: [], currentIndex: 0 });
  };

  const nextImage = () => {
    setLightbox(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length
    }));
  };

  const prevImage = () => {
    setLightbox(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
    }));
  };

  const toggleSpecs = (id) => {
    setOpenSpecsId(openSpecsId === id ? null : id);
  };

  // Container data
  const containers = [
    {
      id: 1,
      name: "20ft / 6m Shipping Container",
      price: "R14,000",
      type: "Standard Container",
      description: "Standard 20ft shipping container for secure storage and transport. Built with industrial-grade materials and designed for maximum durability and security. Perfect for both temporary and permanent storage solutions.",
      image: "/gallery_gen/05a755d8dccf3d197c3379343d210ff4_560x430.03773584906.jpg",
      features: ["Weather resistant", "Secure locking system", "Steel construction", "Stackable design", "Corrosion protected"],
      specs: {
        description: [
          "Maximum payload",
          "Dimensions",
          "Volume",
          "Door openings, width",
          "Door openings, height",
          "Internal, length",
          "Internal, width",
          "Internal, height to load line",
          "Weight, gross",
          "Weight, tare"
        ],
        metric: [
          "28,300 kg",
          "20′ x 8′ x 8'6″",
          "33 m³",
          "2,350 mm",
          "2,274 mm",
          "5,896 mm",
          "2,350 mm",
          "2,393 mm",
          "30,480 kg",
          "2,180 kg"
        ]
      }
    },
    {
      id: 2,
      name: "40ft / 12m Shipping Container",
      price: "R21,000",
      type: "Standard Container",
      description: "Large capacity shipping container for bulk storage and transportation needs. Offers double the storage space of standard 20ft containers while maintaining excellent structural integrity.",
      image: "/gallery_gen/3a4a7e13f31f4b2590c41e3de577ba7e_560x430.03773584906.jpg",
      features: ["Double the capacity", "Industrial grade", "Corrosion resistant", "Easy access", "Weather proof"],
      specs: {
        description: [
          "Maximum payload",
          "Dimensions",
          "Volume",
          "Door openings, width",
          "Door openings, height",
          "Internal, length",
          "Internal, width",
          "Internal, height to load line",
          "Weight, gross",
          "Weight, tare"
        ],
        metric: [
          "28,870 kg",
          "40′ x 8′ x 8'6″",
          "67 m³",
          "2,340 mm",
          "2,274 mm",
          "12,032 mm",
          "2,350 mm",
          "2,393 mm",
          "32,500 kg",
          "3,630 kg"
        ]
      }
    },
    {
      id: 3,
      name: "10ft / 3m Container",
      price: "R10,000",
      type: "Compact Container",
      description: "Perfect for limited space areas and specific custom needs. Ideal for urban environments, small businesses, or as additional storage where space is at a premium.",
      image: "/gallery_gen/dc5461e9c16ce40d23618fcc8cfe74ca_560x430.03773584906.jpg",
      features: ["Space efficient", "Customizable", "Easy relocation", "Affordable", "Quick delivery"],
      hasSpecs: false
    },
    {
      id: 4,
      name: "20ft / 6m Modified Container",
      price: "R25,000",
      type: "Custom Container",
      description: "Modified container tailored for specific commercial or industrial uses. Can be customized with windows, partitions, shelving, and electrical installations to meet your exact requirements.",
      image: "/gallery_gen/4aa7b3bb679b97a21193ddee23cf0448_530x407.jpg",
      features: ["Custom modifications", "Versatile use", "Professional finish", "Durable", "Insulated options"],
      specs: {
        description: [
          "Maximum payload",
          "Dimensions",
          "Volume",
          "Internal, length",
          "Internal, width",
          "Internal, height to load line",
          "Weight, gross",
          "Weight, tare"
        ],
        metric: [
          "28,300 kg",
          "20′ x 8′ x 8'6″",
          "33 m³",
          "5,896 mm",
          "2,350 mm",
          "2,393 mm",
          "30,480 kg",
          "2,180 kg"
        ]
      }
    },
    {
      id: 5,
      name: "40ft / 12m Modified Container",
      price: "R37,000",
      type: "Office/Store/Home",
      description: "Fully customized container solutions for office, retail, or residential use. Turnkey solutions including electrical wiring, insulation, air conditioning, and interior finishing.",
      image: "/gallery_gen/827b8aae8c6641da67759851e407d181_530x407.jpeg",
      features: ["Insulated", "Electrical fitted", "Custom windows", "Flooring included", "Air conditioning"]
    },
    {
      id: 6,
      name: "20ft / 6m Ablution Container",
      price: "R70,000",
      type: "Sanitary Facility",
      description: "Complete ablution facility with plumbing and fixtures installed. Ready-to-use solution for construction sites, events, or temporary facilities requiring sanitary amenities.",
      image: "/gallery_gen/f079771b869c0ba89943bbbed2cfd4cf_530x407.jpeg",
      features: ["Plumbing installed", "Water tanks", "Ventilation", "Waste system", "Hot water"]
    },
    {
      id: 7,
      name: "40ft / 12m Ablution Container",
      price: "R115,000",
      type: "Sanitary Facility",
      description: "Large capacity ablution facility for commercial or event use. Includes multiple stalls, handicap accessibility, and complete plumbing systems for high-traffic situations.",
      image: "/gallery_gen/7cb9622f0e902354e564a6ea1b5cb483_530x407.jpg",
      features: ["Multiple stalls", "Handicap accessible", "Water heating", "Lighting", "Ventilation system"]
    },
    {
      id: 8,
      name: "20ft / 6m Refrigerated Container",
      price: "R45,500",
      type: "Reefer Container",
      description: "Temperature-controlled container for perishable goods storage. Perfect for food storage, pharmaceuticals, or any temperature-sensitive products requiring precise climate control.",
      image: "/gallery_gen/61d7b7ceebe35241845a5e9acd3298af_530x407.jpeg",
      features: ["Temperature control", "Insulated walls", "Monitoring system", "Energy efficient", "Digital controls"]
    },
    {
      id: 9,
      name: "40ft / 12m Refrigerated Container",
      price: "R65,000",
      type: "Reefer Container",
      description: "High-capacity refrigerated container for bulk perishable storage. Advanced cooling technology with remote monitoring capabilities for optimal temperature management.",
      image: "/gallery_gen/8284b06c4c9a08dc038d7baefdf8d798_530x407.png",
      features: ["Large capacity", "Advanced cooling", "Remote monitoring", "Low maintenance", "Backup power"]
    }
  ];
  const [imageLightbox, setImageLightbox] = useState({
  isOpen: false,
  image: '',
  title: ''
});
const openImageLightbox = (image, title) => {
  setImageLightbox({
    isOpen: true,
    image,
    title
  });
  document.body.style.overflow = 'hidden';
};

const closeImageLightbox = () => {
  setImageLightbox({
    isOpen: false,
    image: '',
    title: ''
  });
  document.body.style.overflow = 'auto';
};

  return (
    <>
      <div className="storage-containers-page">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-overlay">
            <div className="container">
              <div className="hero-content">
                <h1 className="hero-title">Storage Containers</h1>
                <p className="hero-subtitle">
                  Secure, durable, and versatile container solutions for all your storage needs
                </p>
                <div className="hero-buttons">
                  <Link to="/contacts" className="btn-primary">
                    <i className="fas fa-envelope"></i> Request Quote
                  </Link>
                  <button className="btn-secondary" onClick={openLightbox}>
                    <i className="fas fa-images"></i> View Gallery
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="gallery-preview-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Container <span className="highlight">Gallery</span></h2>
              <p className="section-subtitle">Browse our wide selection of container solutions</p>
            </div>
            
            <div className="gallery-container" onClick={openLightbox}>
              <div className="gallery-main-image">
                <img 
                  src={containerImages.standard20ft[currentImageIndex]} 
                  alt="Container Gallery" 
                  className="gallery-image"
                />
                <div className="gallery-overlay">
                  <span className="gallery-text">Click to View Full Gallery</span>
                </div>
              </div>
              
              <div className="gallery-dots">
                {containerImages.standard20ft.map((_, index) => (
                  <button
                    key={index}
                    className={`gallery-dot ${index === currentImageIndex ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(index);
                    }}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Container Solutions - UPDATED LAYOUT */}
        <section className="solutions-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Our Container <span className="highlight">Solutions</span></h2>
              <p className="section-subtitle">
                From standard shipping containers to fully customized solutions
              </p>
            </div>

            <div className="container-list">
              {containers.map((container) => (
                <div key={container.id} className="container-item">
                  <div className="container-image-column">
                    <div className="container-image-wrapper">
                     <img 
  src={container.image} 
  alt={container.name}
  className="container-image"
  loading="lazy"
  onClick={() => openImageLightbox(container.image, container.name)}
  style={{ cursor: 'pointer' }}
/>
                      <div className="price-badge">
                        <span className="price">{container.price}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="container-content-column">
                    <div className="container-header">
                      <h3 className="container-name">{container.name}</h3>
                      <span className="container-type">{container.type}</span>
                    </div>
                    
                    <p className="container-description">{container.description}</p>
                    
                    <div className="features-list">
                      {container.features?.map((feature, index) => (
                        <span key={index} className="feature-tag">
                          <i className="fas fa-check-circle"></i> {feature}
                        </span>
                      ))}
                    </div>

                    {container.specs && (
                      <div className="specs-toggle-section">
                        <button 
                          className={`toggle-specs-btn ${openSpecsId === container.id ? 'active' : ''}`}
                          onClick={() => toggleSpecs(container.id)}
                        >
                          <i className="fas fa-chevron-down"></i>
                          {openSpecsId === container.id ? 'Hide Specifications' : 'View Specifications'}
                        </button>
                        
                        <div className={`specs-panel ${openSpecsId === container.id ? 'open' : ''}`}>
                          <div className="specs-grid">
                            <h4 className="specs-title">
                              <i className="fas fa-ruler-combined"></i>
                              Technical Specifications
                            </h4>
                            <div className="specs-content">
                              {container.specs.description.map((item, index) => (
                                <div key={index} className="specs-item">
                                  <span className="spec-label">{item}</span>
                                  <span className="spec-value">{container.specs.metric[index]}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="container-action">
                      <Link to="/contacts" className="inquiry-btn">
                        <i className="fas fa-envelope"></i> Request Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2 className="cta-title">Need a Custom Solution?</h2>
              <p className="cta-text">
                Contact us for custom container modifications tailored to your specific requirements.
                Our team can create the perfect solution for your business needs.
              </p>
              <div className="cta-buttons">
                <Link to="/contacts" className="btn-primary btn-large">
                  <i className="fas fa-phone"></i> Contact Sales
                </Link>
                <Link to="/purchase-order" className="btn-secondary btn-large">
                  <i className="fas fa-shopping-cart"></i> Place Order
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox */}
      {lightbox.isOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <i className="fas fa-times"></i>
            </button>
            
            <button className="lightbox-nav lightbox-prev" onClick={prevImage}>
              <i className="fas fa-chevron-left"></i>
            </button>
            
            <div className="lightbox-content">
              <img 
                src={lightbox.images[lightbox.currentIndex]} 
                alt={`Container image ${lightbox.currentIndex + 1}`}
                className="lightbox-image"
              />
              <div className="lightbox-counter">
                {lightbox.currentIndex + 1} / {lightbox.images.length}
              </div>
            </div>
            
            <button className="lightbox-nav lightbox-next" onClick={nextImage}>
              <i className="fas fa-chevron-right"></i>
            </button>
            
            <div className="lightbox-thumbnails">
              {lightbox.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  className={`thumbnail ${index === lightbox.currentIndex ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox(prev => ({ ...prev, currentIndex: index }));
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Individual Image Lightbox */}
{imageLightbox.isOpen && (
  <div className="image-lightbox-overlay" onClick={closeImageLightbox}>
    <div className="image-lightbox-content" onClick={(e) => e.stopPropagation()}>
      <button className="image-lightbox-close" onClick={closeImageLightbox}>
        <i className="fas fa-times"></i>
      </button>
      <img 
        src={imageLightbox.image} 
        alt={imageLightbox.title}
        className="image-lightbox-img"
      />
      <p className="image-lightbox-title">{imageLightbox.title}</p>
    </div>
  </div>
)}
    </>
  );
};

export default StorageContainers;