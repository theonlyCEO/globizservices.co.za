import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DieselGenerators.css';

// Image arrays for gallery
const generatorImages = [
  '/gallery_gen/5374dbedfa8d514ea501e4c91f280210_530x407.jpg',
  '/gallery_gen/6727d69fa5b92363547c442499f2bddb_530x407.jpg',
  '/gallery_gen/c129da4d3a848ac0278fee43c738a622_530x407.jpg',
  '/gallery_gen/e4603c7e5356b60eee9c51c50e3469c9_530x407.jpg',
  '/gallery_gen//4bfa282469f344e982edbb8becb32f95_530x407.jpg',
  '/gallery_gen/6e564b52cfee7518443f2c528acee059_530x407.jpg',
  '/gallery_gen/ca1432bad32d5afe2b0b79b8320b301a_530x407.jpg',
  '/gallery_gen/ceb983e44e587ae51115d85dc3c828c6_530x407.jpg'
];

// Generator data
const generators = [
  {
    id: 1,
    price: "R6,000",
    name: "1KVA Petrol Generator",
    type: "Petrol Generator",
    image: "/gallery_gen/1e072c2ac0d0d4c56c53a2566f50b9b1_560x430.03773584906.jpg",
    description: "Compact and portable 1KVA petrol generator perfect for home use and small appliances.",
    features: ["Portable", "Easy start", "Fuel efficient"],
    specifications: [
      { label: "Model", value: "DY1200LBI" },
      { label: "Frequency(Hz)", value: "50/60" },
      { label: "Ignition System", value: "T.C.I" },
      { label: "Fuel", value: "Unleaded Gasoline" },
      { label: "Type", value: "Forced Air-cooled, 4-stroke, OHC" },
      { label: "Rated AC Output(KW)", value: "1.0" },
      { label: "Engine Model", value: "XY147F" },
      { label: "Bore×Stroke(mm)", value: "47×41.5" },
      { label: "Fuel Tank Capacity(L)", value: "3.6" },
      { label: "Oil Capacity(L)", value: "0.6" },
      { label: "Net Dimension: (L×W×H)mm", value: "492×262×406" },
      { label: "Net Weight/Dry Weight(kg)", value: "18.5/20.5" }
    ]
  },
  {
    id: 2,
    price: "R7,000",
    name: "1.6KW Inverter Generator",
    type: "Inverter Generator",
    image: "/gallery_gen/ee86cfeac096d341cd531546a4f57ff1_560x430.03773584906.jpg",
    description: "Advanced inverter technology provides clean and stable power for sensitive electronics.",
    features: ["Clean power", "Quiet operation", "Portable"],
    specifications: [
      { label: "Brand Name", value: "GS Moon" },
      { label: "Model Number", value: "XYG2000i" },
      { label: "Output Type", value: "AC Single Phase" },
      { label: "Speed", value: "5000" },
      { label: "Frequency", value: "50Hz" },
      { label: "Rated Power", value: "1.6kw" },
      { label: "Rated Voltage", value: "230V" },
      { label: "Rated Current", value: "10a" },
      { label: "Color", value: "Yellow,Red,Blue" },
      { label: "Wave type", value: "Pure sine wave" }
    ]
  },
  {
    id: 3,
    price: "R7,000",
    name: "1.6KW Kipor Generator",
    type: "Inverter Generator",
    image: "/gallery_gen/8d2ec72f7546672d9619a8988b63c238_560x430.03773584906.jpg",
    description: "Reliable Kipor inverter generator with pure sine wave output.",
    features: ["Pure sine wave", "Low noise", "Portable"],
    specifications: [
      { label: "Brand Name", value: "Kipor" },
      { label: "Model Number", value: "IG2000" },
      { label: "Output Type", value: "AC Single Phase" },
      { label: "Speed", value: "5000" },
      { label: "Frequency", value: "50Hz" },
      { label: "Rated Power", value: "1.6kw" },
      { label: "Rated Voltage", value: "230V" },
      { label: "Rated Current", value: "10a" },
      { label: "Color", value: "Yellow,Red,Blue" },
      { label: "Wave type", value: "Pure sine wave" }
    ]
  },
  {
    id: 4,
    price: "R10,000",
    name: "3KW Diesel Generator",
    type: "Diesel Generator",
    image: "/gallery_gen/ceb983e44e587ae51115d85dc3c828c6_530x407.jpg",
    description: "Robust 3KW diesel generator suitable for construction sites and small businesses.",
    features: ["Diesel engine", "High torque", "Durable"],
    specifications: [
      { label: "Brand Name", value: "PUXIN" },
      { label: "Model Number", value: "PX-3KW" },
      { label: "Output Type", value: "AC Single Phase" },
      { label: "Speed", value: "1500RPM" },
      { label: "Frequency", value: "50HZ" },
      { label: "Rated Power", value: "3000W" },
      { label: "Rated Voltage", value: "230V" },
      { label: "Rated Current", value: "12V 8.3A" },
      { label: "Generator Type", value: "Single-phase Brush Motor" },
      { label: "Displacement", value: "163cc" },
      { label: "Ignition System", value: "T.C.I." },
      { label: "Engine oil capacity", value: "0.55L" },
      { label: "Suitable gas", value: "Biogas/LPG" },
      { label: "Engine Type", value: "CC168F" },
      { label: "Gas consumption", value: "2.1 m3/h" },
      { label: "Bore X Stroke", value: "68 x 45mm" },
      { label: "Dimensions", value: "710*525*560mm" },
      { label: "Weight", value: "75kg" },
      { label: "HS CODE", value: "85022000" },
      { label: "General Temperature Requirement", value: "-5°C~40°C" }
    ]
  },
  {
    id: 5,
    price: "R12,000",
    name: "5KVA Diesel Generator",
    type: "Standby Generator",
    image: "/gallery_gen/ca1432bad32d5afe2b0b79b8320b301a_530x407.jpg",
    description: "Reliable 5KVA diesel generator perfect for home backup power and small businesses.",
    specsText: `Prime Power : 4KW / 5.0KVA 240 Volts 20Amps/ Standby Power : 4KW / 5.0kVA
Power Factor : 0.8 / Phase Voltage : Single Phase 240 Volt
Frequency : 50 Hertz
Engine : OEM SH186FAE Single Cylinder 11hp 418cc Yanmar Style Diesel
RPM : 3000/min (Clockwise - View From Flywheel)
Cooling Method : Air Cooled / Oil type & Capacity : 15W/40 – 1.6LT
Alternator : Single Phase Brushed With AVR
Starter System : 12 volt Electric - 32A/H Battery Included
Individual Items : Hour-Hertz-Volt Meter
Low Oil Light. Low Oil Shutdown
Safety Systems : Battery Isolator - No
Emergency Stop - No
Failsafe Shutdown Fuel Solenoid - No
Noise Level : 70 dBA at 7 metres
Fuel Tank Capacity : 15 Litres (-/c Fuel Gauge)
Running Time : 10-12 Hours Depending On Load
Fuel Consumption : 1.1 litres/hour (Average)
Chassis Enclosure : Silenced Cabinet
Sound Deadening, Weather Resistant`
  },
  {
    id: 6,
    price: "R15,000",
    name: "6KVA Diesel Generator",
    type: "Industrial Generator",
    image: "/gallery_gen/6e564b52cfee7518443f2c528acee059_530x407.jpg",
    description: "Heavy-duty 6KVA diesel generator designed for industrial applications.",
    specsText: `Prime Power : 4.6KW / 5.0KVA 240 Volts 20Amps
Standby Power : 5.5KW / 6.0kVA
Power Factor : 0.8
Phase Voltage : Single Phase 240 Volt
Frequency : 50 Hertz
Engine : OEM SH186FAE Single Cylinder 11hp 418cc Yanmar Style Diesel
RPM : 3000/min (Clockwise - View From Flywheel)
Cooling Method : Air Cooled
Oil type & Capacity : 15W/40 – 1.6LT
Alternator : Single Phase Brushed With AVR
Starter System : 12 volt Electric - 32A/H Battery Included
Controller : No
Individual Items : Hour-Hertz-Volt Meter
Low Oil Light
Low Oil Shutdown
Safety Systems : Battery Isolator - No
Emergency Stop - No
Failsafe Shutdown Fuel Solenoid - No
Noise Level : 70 dBA at 7 metres
Fuel Tank Capacity : 15 Litres (-/c Fuel Gauge)
Running Time : 10-12 Hours Depending On Load
Fuel Consumption : 1.1 litres/hour (Average)
Chassis Enclosure : Silenced Cabinet
Sound Deadening, Weather Resistant`
  },
  {
    id: 7,
    price: "R23,000",
    name: "9KVA Diesel Generator",
    type: "Commercial Generator",
    image: "/gallery_gen/4bfa282469f344e982edbb8becb32f95_530x407.jpg",
    description: "Commercial-grade 9KVA diesel generator with smart controller and water cooling.",
    specsText: `Prime Power : 9kW / 9kVA 240 Volts 37Amps
Standby Power : 9.4kW / 9.4kVA
Power Factor : 1.0
Phase Voltage : Single Phase 240 Volt
Frequency : 50 Hertz
Engine : OEM 3 Cylinder Diesel
RPM : 1500/min
Cooling Method : Water Cooled 
Alternator : Single Phase 4 Pole Brushless Synchronous -/c AVR
Starter System : 12 volt Electric - Battery Included
Controller : Smartgen HGM6100K Series
2 Wire / Remote Start Capable
Over Temperature Protection
Over Current Protection
Low Oil Protection
Safety Systems : Battery Isolator
Emergency Stop
Failsafe Shutdown Fuel Solenoid
Noise Level : 65 dBA at 7 metres
Fuel Tank Capacity : 90 Litres (-/c Fuel Gauge)
Running Time : 40 Hours Continuous (prime load)
Fuel Consumption : 2.2 litres/hour (prime load)
Chassis Enclosure : Lockable
Sound Deadening Throughout
Weather Resistant Powder Coating
Stainless Steel Fittings`
  },
  {
    id: 8,
    price: "R27,000",
    name: "10KVA Diesel Generator",
    type: "Three Phase Generator",
    image: "/gallery_gen/e4603c7e5356b60eee9c51c50e3469c9_530x407.jpg",
    description: "Three-phase 10KVA diesel generator ideal for industrial applications.",
    specsText: `RATED OUTPUT: 10 KVA
VOLTAGE: 415 V
CLASS OF RATING: STANDBY
ALTERNATOR: BRUSHLESS WITH AVR
NUMBER OF PHASE: 3
DIESEL ENGINE
MAKE AND MODEL: LAIDONG
NUMBER OF CYLINDER: 3
TYPE: VERTICAL INLINE 3
SPEED: 1500 RPM
FUEL TANK: 93 Ltrs
FUEL CONSUMPTION: 2 L/H (75% LOAD)
ESTIMATED RUN TIME: 46 HOURS (75% LOAD)
MINE SITE USE AND SAFTEY
BUNDED FUEL TANK: YES
EMERGENCY STOP: YES
BATTERY ISOLATOR: YES
SOUTH AFRICAN STANDARDS: YES
CANOPY
FULLY ENCLOSED SOUND PROOF CANOPY: YES
NOISE LEVEL: 64 DbA @ 7M
OUTLETS: 3 X 15 AMP (240V), 1 X 20 AMP (415V)
DIMENSIONS & WEIGHT
DIMENSIONS: 1800MM L X 780MM W X 1160MM H
WEIGHT: 650 KG`
  },
  {
    id: 9,
    price: "R33,000",
    name: "12KVA Diesel Generator",
    type: "Heavy Duty Generator",
    image: "/gallery_gen/c129da4d3a848ac0278fee43c738a622_530x407.jpg",
    description: "High-capacity 12KVA diesel generator with advanced protection features.",
    specsText: `Prime Power : 12kW / 12kVA 240 Volts 50Amps 
Standby Power : 13kW / 13kVA 
Power Factor : 1 
Phase Voltage : Single Phase 240 Volt 
Frequency : 50 Hertz 
Engine : OEM 4 Cylinder Diesel 
RPM : 1500/min 
Cooling Method : Water Cooled 
Alternator : Single Phase 4 Pole Brushless Synchronous -/c AVR 
Starter System : 12 volt Electric - Battery Included 
Controller : Smartgen HGM6100K Series 
2 Wire / Remote Start Capable 
Over Temperature Protection 
Over Current Protection 
Low Oil Protection 
Safety Systems : Battery Isolator 
Emergency Stop 
Failsafe Shutdown Fuel Solenoid 
Noise Level : 60 dBA at 7 metres 
Fuel Tank Capacity : 97 Litres (-/c Fuel Gauge) 
Running Time : 30 Hours Continuous (prime load) 
Fuel Consumption : 3 litres/hour (prime load) 
Chassis Enclosure : Lockable 
Sound Deadening Throughout 
Weather Resistant Powder Coating 
Stainless Steel Fittings`
  },
  {
    id: 10,
    price: "R40,000",
    name: "15KVA Diesel Generator",
    type: "Three Phase Industrial",
    image: "/gallery_gen/6727d69fa5b92363547c442499f2bddb_530x407.jpg",
    description: "Industrial 15KVA three-phase diesel generator with ATS compatibility.",
    specsText: `Prime Power : 12kW / 15kVA 415 Volts 21Amps
Standby Power : 13kW / 16kVA
Power Factor : 0.8
Phase Voltage : Three Phase 415 Volt
Frequency : 50 Hertz
Engine : OEM 4 Cylinder Diesel
RPM : 1500/min
Cooling Method : Water Cooled -
Alternator : Three Phase 4 Pole Brushless Synchronous -/c AVR
Starter System : 12 volt Electric - Battery Included
Controller : Smartgen HGM6100K Series
2 Wire / Remote Start Capable
Over Temperature Protection
Over Current Protection
Low Oil Protection
Safety Systems : Battery Isolator
Emergency Stop
Failsafe Shutdown Fuel Solenoid
Noise Level : 60 dBA at 7 metres
Fuel Tank Capacity : 97 Litres (-/c Fuel Gauge)
Running Time : 30 Hours Continuous (prime load)
Fuel Consumption : 3 litres/hour (prime load)
Chassis Enclosure : Lockable
Sound Deadening Throughout
Weather Resistant Powder Coating
Stainless Steel Fittings`
  },
  {
    id: 11,
    price: "R85,000",
    name: "30KVA Diesel Generator",
    type: "Industrial Power Plant",
    image: "/gallery_gen/5374dbedfa8d514ea501e4c91f280210_530x407.jpg",
    description: "Powerful 30KVA diesel generator with Isuzu engine for heavy industrial use.",
    specsText: `Prime Power : 24kW / 30kVA 415Volts 42Amps
Standby Power : 26kW / 33kVA
Power Factor : 0.8
Phase Voltage : Three Phase 415 Volt
Frequency : 50 Hertz
Engine : Isuzu 4 Cylinder Diesel 4JB1 T
RPM : 1500/min
Cooling Method : Water Cooled 
Alternator : Three Phase 4 Pole Brushless Synchronous -/c AVR
Starter System : 12 volt Electric - Battery Included
Controller : Smartgen HGM6100K Series
2 Wire / Remote Start Capable
Over Temperature Protection
Over Current Protection
Low Oil Protection
Safety Systems : Battery Isolator
Emergency Stop
Failsafe Shutdown Fuel Solenoid
Noise Level : 65 dBA at 7 metres
Fuel Tank Capacity : 145 Litres (-/c Fuel Gauge)
Running Time : 24 Hours Continuous (prime load)
Fuel Consumption : 6 litres/hour (prime load)
Chassis Enclosure : Lockable
Sound Deadening Throughout
Weather Resistant Powder Coating
Stainless Steel Fittings`
  }
];

const DieselGenerators = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [openSpecsId, setOpenSpecsId] = useState(null);
  const [openTextSpecsId, setOpenTextSpecsId] = useState(null);


  // Add this state near your other states
const [lightbox, setLightbox] = useState({
  isOpen: false,
  image: '',
  title: ''
});

// Add this function
const openLightbox = (image, title) => {
  setLightbox({
    isOpen: true,
    image,
    title
  });
  document.body.style.overflow = 'hidden';
};

// Add this function
const closeLightbox = () => {
  setLightbox({
    isOpen: false,
    image: '',
    title: ''
  });
  document.body.style.overflow = 'auto';
};

// Add this useEffect for keyboard support
useEffect(() => {
  const handleKeyDown = (e) => {
    if (lightbox.isOpen && e.key === 'Escape') {
      closeLightbox();
    }
  };
  document.addEventListener('keydown', handleKeyDown);
  return () => document.removeEventListener('keydown', handleKeyDown);
}, [lightbox.isOpen]);
  // Auto-rotate images for the gallery
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % generatorImages.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const toggleSpecs = (id) => {
    setOpenSpecsId(openSpecsId === id ? null : id);
  };

  const toggleTextSpecs = (id) => {
    setOpenTextSpecsId(openTextSpecsId === id ? null : id);
  };

  return (
    <div className="diesel-generators-page">
      {/* Hero Section - Updated */}
      <section className="generator-hero">
        <img 
          src="/gallery_gen/7c91eeb08a9075e01bbbcda4a08ca428_2350x880.png" 
          alt="Diesel Generators Banner" 
          className="hero-image"
        />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Diesel Generators</h1>
            <p className="hero-subtitle">
              Reliable power solutions for homes, businesses, and industrial applications.
              Choose from our wide range of generators for all your power needs.
            </p>
            <div className="hero-buttons">
              <Link to="/contacts" className="btn-primary">
                <i className="fas fa-envelope"></i> Request Quote
              </Link>
              <a href="#generators" className="btn-secondary">
                <i className="fas fa-bolt"></i> View Generators
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="gallery-preview-section">
        <div className="section-header">
          <h2 className="section-title">Generator <span className="highlight">Gallery</span></h2>
          <p className="section-subtitle">Browse our wide selection of generator solutions</p>
        </div>
        
        <div className="gallery-container">
          <div className="gallery-main-image">
            <img 
              src={generatorImages[currentImageIndex]} 
              alt="Generator Gallery" 
              className="gallery-image"
            />
            <div className="gallery-overlay">
              <span className="gallery-text">Generator Solutions Gallery</span>
            </div>
          </div>
          
          <div className="gallery-dots">
            {generatorImages.map((_, index) => (
              <button
                key={index}
                className={`gallery-dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Generators List - Updated Layout */}
      <section className="solutions-section" id="generators">
        <div className="section-header">
          <h2 className="section-title">Available <span className="highlight">Generators</span></h2>
          <p className="section-subtitle">
            From portable generators to industrial power solutions
          </p>
        </div>

        <div className="generator-list">
          {generators.map((generator) => (
            <div key={generator.id} className="generator-item">
              <div className="generator-image-column">
                <div className="generator-image-wrapper">
<img 
  src={generator.image} 
  alt={generator.name}
  className="generator-image"
  loading="lazy"
  onClick={() => openLightbox(generator.image, generator.name)}
  style={{ cursor: 'pointer' }}
/>
                  <div className="price-badge">
                    <span className="price">{generator.price}</span>
                  </div>
                </div>
              </div>
              
              <div className="generator-content-column">
                <div className="generator-header">
                  <h3 className="generator-name">{generator.name}</h3>
                  <span className="generator-type">{generator.type}</span>
                </div>
                
                <p className="generator-description">
                  {generator.description}
                </p>
                
                {generator.features && (
                  <div className="features-list">
                    {generator.features.map((feature, index) => (
                      <span key={index} className="feature-tag">
                        <i className="fas fa-check-circle"></i> {feature}
                      </span>
                    ))}
                  </div>
                )}

                {generator.specifications && (
                  <div className="specs-toggle-section">
                    <button 
                      className={`toggle-specs-btn ${openSpecsId === generator.id ? 'active' : ''}`}
                      onClick={() => toggleSpecs(generator.id)}
                    >
                      <i className="fas fa-chevron-down"></i>
                      {openSpecsId === generator.id ? 'Hide Specifications' : 'View Specifications'}
                    </button>
                    
                    <div className={`specs-panel ${openSpecsId === generator.id ? 'open' : ''}`}>
                      <div className="specs-grid">
                        <h4 className="specs-title">
                          <i className="fas fa-list-alt"></i>
                          Technical Specifications
                        </h4>
                        <div className="specs-content">
                          {generator.specifications.map((spec, index) => (
                            <div key={index} className="specs-item">
                              <span className="spec-label">{spec.label}</span>
                              <span className="spec-value">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {generator.specsText && (
                  <div className="specs-toggle-section">
                    <button 
                      className={`toggle-specs-btn ${openTextSpecsId === generator.id ? 'active' : ''}`}
                      onClick={() => toggleTextSpecs(generator.id)}
                    >
                      <i className="fas fa-chevron-down"></i>
                      {openTextSpecsId === generator.id ? 'Hide Detailed Specifications' : 'View Detailed Specifications'}
                    </button>
                    
                    <div className={`specs-text-panel ${openTextSpecsId === generator.id ? 'open' : ''}`}>
                      <div className="specs-text-content">
                        <div className="specs-text">
                          {generator.specsText}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="generator-action">
                  <Link to="/contacts" className="inquiry-btn">
                    <i className="fas fa-envelope"></i> Send Inquiry
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Need a Custom Power Solution?</h2>
          <p className="cta-text">
            Contact us for custom generator installations, power systems, and expert advice on selecting the right generator for your needs.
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
      </section>

      {/* Contact Section - Updated */}
      <div className="contact-section">
        <h3>
          <strong>
            <Link to="/contacts">
              <span style={{color: '#ff5100'}}>Contact us</span>
            </Link>
            {' '}for Large Capacity Generators that are not displayed here. State the Generator Capacity and exact delivery address to enable us quote you including delivery. We ensure the Availability of spare parts for all generators that we sell. We have a 24 Months Guarantee. Even after the expiration of the Guarantee, our technicians are still available to offer you Repair Services at very minimal prices.
          </strong>
        </h3>
        <h3>Thanks</h3>
      </div>
      {/* Lightbox Modal */}
{lightbox.isOpen && (
  <div className="lightbox-overlay" onClick={closeLightbox}>
    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
      <button className="lightbox-close" onClick={closeLightbox}>
        <i className="fas fa-times"></i>
      </button>
      <img 
        src={lightbox.image} 
        alt={lightbox.title}
        className="lightbox-image"
      />
      <p className="lightbox-title">{lightbox.title}</p>
    </div>
  </div>
)}
    </div>
  );
};

export default DieselGenerators;