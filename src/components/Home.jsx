import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// ACTUAL IMAGE PATHS from the HTML galleries (not thumbnails)
const excaImages = [
  '/gallery_gen/d09cc9f95ee6fe0fb6fca5b2f7feb782.jpg', // Excavator 1 actual image
  './gallery_gen/280dfd56899c28f979ae86700e9f3719.jpg'  // Excavator 2 actual image
];

const storageImages = [
  './gallery_gen/67a102e393e279aabfb6b7f00213ca60.jpg',  // Storage 1 actual image
  './gallery_gen/0184dcdd095c68e84f4f466543378aed.jpg',  // Storage 2 actual image
  './gallery_gen/05a755d8dccf3d197c3379343d210ff4.jpg',  // Storage 3 actual image
  './gallery_gen/dc5461e9c16ce40d23618fcc8cfe74ca_560x430.03773584906.jpg',  // Storage 4 actual image
  './gallery_gen/4aa7b3bb679b97a21193ddee23cf0448_530x407.jpg',  // Storage 5 actual image
  './gallery_gen/827b8aae8c6641da67759851e407d181_530x407.jpeg'   // Storage 6 actual image
];

const machineryImages = [
  '/gallery_gen/7a3167f95dead9c76a1a5e4524d2164a_390x310.jpg',  // Machinery 1 actual image
  '/gallery_gen/fb21d91b1da1fdc8261e6a0bf754525e_390x310.jpg',  // Machinery 2 actual image
  '/gallery_gen/dfdcd7f86dd122082c381d5c08cf8263_390x310.jpg',  // Machinery 3 actual image
  '/gallery_gen/4cc302b80177b7efa48f4bf17efc41d0_390x310.jpg',  // Machinery 4 actual image
  '/gallery_gen/c702b9bf7fb61d997eab542d700f809a_390x310.jpg',  // Machinery 5 actual image
  '/gallery_gen/002c32cd909b0bd3d95a2a616b3bcf01_390x310.jpg',  // Machinery 6 actual image
  '/gallery_gen/03a863f9502cb1d4051430fd91c3dafb_390x310.jpg',  // Machinery 7 actual image
  '/gallery_gen/8230bad1a654bd5966bbe94d7b961423_390x310.jpg',  // Machinery 8 actual image
  '/gallery_gen/3173ed361fe19368731471c50177f7ad_390x310.jpg',  // Machinery 9 actual image
  '/gallery_gen/0e67dfea88c820837b42d4f300fef21f_390x310.jpg',  // Machinery 10 actual image
  '/gallery_gen/1f45f784ffed558a69ce1161ce5d5a50_390x310.jpg',  // Machinery 11 actual image
  '/gallery_gen/4940323b1660630d8a6f710dc6d2bc91_390x310.jpg',  // Machinery 12 actual image
  '/gallery_gen/eb84df44f58c6ce342bdb2f1ec6b5e9f_390x310.jpg',  // Machinery 13 actual image
  '/gallery_gen/241a6811711d90d2b070437e4c431799_390x690.jpg',  // Machinery 14 actual image
  '/gallery_gen/72ea97debd94eaacdb2a15f0b71a8f53_390x310.jpg'   // Machinery 15 actual image
];

const generatorImages = [
"/gallery_gen/770763cf76f459398d095cc4ea1f8e23.jpg",  // Generator 1 actual image
  '/gallery_gen/edc370fce9c66333328bbc9829d50e3c.jpg',  // Generator 2 actual image
  '/gallery_gen/5374dbedfa8d514ea501e4c91f280210_530x407.jpg',
  '/gallery_gen/6727d69fa5b92363547c442499f2bddb_530x407.jpg',
  '/gallery_gen/c129da4d3a848ac0278fee43c738a622_530x407.jpg',
  '/gallery_gen/e4603c7e5356b60eee9c51c50e3469c9_530x407.jpg',
  '/gallery_gen//4bfa282469f344e982edbb8becb32f95_530x407.jpg',
  '/gallery_gen/6e564b52cfee7518443f2c528acee059_530x407.jpg',
  '/gallery_gen/ca1432bad32d5afe2b0b79b8320b301a_530x407.jpg',
  '/gallery_gen/ceb983e44e587ae51115d85dc3c828c6_530x407.jpg'
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState({
    exca: 0,
    storage: 0,
    machinery: 0,
    generator: 0
  });

  // Lightbox state
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    gallery: '',
    currentIndex: 0
  });

  const [imageErrors, setImageErrors] = useState({
    exca: false,
    storage: false,
    machinery: false,
    generator: false
  });

  useEffect(() => {
    const intervals = {};
    
    // Set up slideshow for each gallery exactly matching HTML intervals
    intervals.exca = setInterval(() => {
      setCurrentSlide(prev => ({
        ...prev,
        exca: (prev.exca + 1) % excaImages.length
      }));
    }, 10000);

    intervals.storage = setInterval(() => {
      setCurrentSlide(prev => ({
        ...prev,
        storage: (prev.storage + 1) % storageImages.length
      }));
    }, 6000);

    intervals.machinery = setInterval(() => {
      setCurrentSlide(prev => ({
        ...prev,
        machinery: (prev.machinery + 1) % machineryImages.length
      }));
    }, 3000);

    intervals.generator = setInterval(() => {
      setCurrentSlide(prev => ({
        ...prev,
        generator: (prev.generator + 1) % generatorImages.length
      }));
    }, 3000);

    return () => {
      Object.values(intervals).forEach(interval => clearInterval(interval));
    };
  }, []);

  const handleImageError = (gallery) => {
    console.error(`Image failed to load for ${gallery} gallery`);
    setImageErrors(prev => ({ ...prev, [gallery]: true }));
  };

  const openLightbox = (gallery, index = 0) => {
    setLightbox({
      isOpen: true,
      gallery,
      currentIndex: index
    });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, gallery: '', currentIndex: 0 });
  };

  const nextImage = () => {
    const currentGallery = getCurrentGallery();
    setLightbox(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % currentGallery.length
    }));
  };

  const prevImage = () => {
    const currentGallery = getCurrentGallery();
    setLightbox(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + currentGallery.length) % currentGallery.length
    }));
  };

  const getCurrentGallery = () => {
    switch (lightbox.gallery) {
      case 'exca': return excaImages;
      case 'storage': return storageImages;
      case 'machinery': return machineryImages;
      case 'generator': return generatorImages;
      default: return [];
    }
  };

  const currentGallery = getCurrentGallery();

  return (
    <>
      <div className="home-page">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-overlay">
            <div className="container">
              <div className="hero-content">
                <h1 className="hero-title">Global Business Services</h1>
                <p className="hero-subtitle">
                  Your trusted partner for industrial equipment, generators, storage containers, and machinery solutions
                </p>
                <div className="hero-buttons">
                  <Link to="/storage-containers" className="btn-primary">
                    Browse Products
                  </Link>
                  <Link to="/contacts" className="btn-secondary">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">
                Welcome to <span className="highlight">Global Business Services</span>
              </h2>
              <p className="welcome-text">
                Click on the Category of Item you need below for more details and available Models/Types.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Our <span className="highlight">Categories</span></h2>
            </div>

            <div className="categories-grid">
              {/* Excavators/Graders */}
              <div className="category-card">
                <div 
                  className="category-image-container"
                  onClick={() => openLightbox('exca', currentSlide.exca)}
                  style={{ cursor: 'pointer' }}
                >
                  {imageErrors.exca ? (
                    <div className="image-error">Image not found</div>
                  ) : (
                    <img 
                      src={excaImages[currentSlide.exca]} 
                      alt="Excavators/Graders" 
                      className="category-image"
                      onError={() => handleImageError('exca')}
                    />
                  )}
                  <div className="category-overlay">
                    <span className="view-gallery">View Gallery</span>
                  </div>
                </div>
                <div className="category-content">
                  <h3 className="category-title">Excavators & Graders</h3>
                  <p className="category-description">
                    Heavy construction equipment for earthmoving and grading operations
                  </p>
                </div>
              </div>

              {/* Storage Containers */}
              <div className="category-card">
                <div 
                  className="category-image-container"
                  onClick={() => openLightbox('storage', currentSlide.storage)}
                  style={{ cursor: 'pointer' }}
                >
                  {imageErrors.storage ? (
                    <div className="image-error">Image not found</div>
                  ) : (
                    <img 
                      src={storageImages[currentSlide.storage]} 
                      alt="Storage Containers" 
                      className="category-image"
                      onError={() => handleImageError('storage')}
                    />
                  )}
                  <div className="category-overlay">
                    <span className="view-gallery">View Gallery</span>
                  </div>
                </div>
                <div className="category-content">
                  <Link to="/storage-containers" className="category-link">
                    <h3 className="category-title">Storage Containers</h3>
                  </Link>
                  <p className="category-description">
                    Secure and durable storage solutions for industrial and commercial use
                  </p>
                </div>
              </div>

              {/* Machinery */}
              <div className="category-card">
                <div 
                  className="category-image-container"
                  onClick={() => openLightbox('machinery', currentSlide.machinery)}
                  style={{ cursor: 'pointer' }}
                >
                  {imageErrors.machinery ? (
                    <div className="image-error">Image not found</div>
                  ) : (
                    <img 
                      src={machineryImages[currentSlide.machinery]} 
                      alt="All machine species" 
                      className="category-image"
                      onError={() => handleImageError('machinery')}
                    />
                  )}
                  <div className="category-overlay">
                    <span className="view-gallery">View Gallery</span>
                  </div>
                </div>
                <div className="category-content">
                  <Link to="/machinery" className="category-link">
                    <h3 className="category-title">Industrial Machinery</h3>
                  </Link>
                  <p className="category-description">
                    Wide range of machinery for various industrial applications
                  </p>
                </div>
              </div>

              {/* Generators */}
              <div className="category-card">
                <div 
                  className="category-image-container"
                  onClick={() => openLightbox('generator', currentSlide.generator)}
                  style={{ cursor: 'pointer' }}
                >
                  {imageErrors.generator ? (
                    <div className="image-error">Image not found</div>
                  ) : (
                    <img 
                      src={generatorImages[currentSlide.generator]} 
                      alt="Generators" 
                      className="category-image"
                      onError={() => handleImageError('generator')}
                    />
                  )}
                  <div className="category-overlay">
                    <span className="view-gallery">View Gallery</span>
                  </div>
                </div>
                <div className="category-content">
                  <Link to="/diesel-generators" className="category-link">
                    <h3 className="category-title">Generators</h3>
                  </Link>
                  <p className="category-description">
                    Reliable power solutions for home, industrial, and commercial use
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2 className="cta-title">Need Assistance?</h2>
              <p className="cta-text">
                Contact us today for expert advice and competitive quotations on all our products.
              </p>
              <div className="cta-buttons">
                <Link to="/contacts" className="btn-primary btn-large">
                  <i className="fas fa-envelope"></i> Send Inquiry
                </Link>
                <div className="contact-info">
                  <p className="contact-item">
                    <i className="fas fa-phone"></i> Tel/WhatsApp: +27656681087
                  </p>
                  <p className="contact-item">
                    <i className="fas fa-envelope"></i> sales@globizservices.co.za
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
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
                src={currentGallery[lightbox.currentIndex]} 
                alt={`Gallery image ${lightbox.currentIndex + 1}`}
                className="lightbox-image"
              />
              <div className="lightbox-counter">
                {lightbox.currentIndex + 1} / {currentGallery.length}
              </div>
            </div>
            
            <button className="lightbox-nav lightbox-next" onClick={nextImage}>
              <i className="fas fa-chevron-right"></i>
            </button>
            
            <div className="lightbox-thumbnails">
              {currentGallery.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  className={`thumbnail ${index === lightbox.currentIndex ? 'active' : ''}`}
                  onClick={() => setLightbox(prev => ({ ...prev, currentIndex: index }))}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;