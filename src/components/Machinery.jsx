import React,{useState,useEffect} from 'react';
import { Link } from 'react-router-dom';
import './Machinery.css'; // You'll need to create this CSS file

const Machinery = () => {

    const [lightbox, setLightbox] = useState({
  isOpen: false,
  currentImage: '',
  currentTitle: ''
});

const openLightbox = (image, title) => {
  setLightbox({
    isOpen: true,
    currentImage: image,
    currentTitle: title
  });
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  setLightbox({ isOpen: false, currentImage: '', currentTitle: '' });
  document.body.style.overflow = 'auto';
};

// Add keyboard support (optional but recommended)
useEffect(() => {
  const handleKeyDown = (e) => {
    if (lightbox.isOpen && e.key === 'Escape') closeLightbox();
  };
  document.addEventListener('keydown', handleKeyDown);
  return () => document.removeEventListener('keydown', handleKeyDown);
}, [lightbox.isOpen]);
  const machineryItems = [
    {
      id: 1,
      title: "Corn grits and corn flour grinder machine",
      price: "R20,000",
      description: "Our machine can peel the corn skin and wheat skin. Power: 3-4kw, Capacity: 500kg/h.",
      image: "gallery_gen/65dbc2747942f17545edd61f57892f29_390x310.jpg"
    },
    {
      id: 2,
      title: "Animal feed pellet machine",
      price: "R25,000",
      description: "1-3t/h animal feed pellet machine. Power: 22kw-55kw. Final pellets: 3-10mm.",
      image: "gallery_gen/6eb5fd4c493d2222589599be699ca09d_390x310.jpg"
    },
    {
      id: 3,
      title: "Ring die feed pellet machine",
      price: "R40,000",
      description: "Ring die feed pellet machine for animal and chicken. Model: SZLH400, 420, 508. Capacity:1-4t/h. Pellet size:3-12mm.",
      image: "gallery_gen/5548fedab6330ed0558ff6cc4d9adad6_390x310.jpg"
    },
    {
      id: 4,
      title: "Flat die animal feed pellet making machine",
      price: "R10,000",
      description: "Raw materials: sawdust, crushed leaf, straw, tree branch, rice husk, sunflower stalk, wood chips. Capacity:100-1800kg/h. Mould diameter:120-400mm.",
      image: "gallery_gen/3bef4676aef94a98a0ff519fad11440c_390x310.jpg"
    },
    {
      id: 5,
      title: "Chocolate fine grinding machine",
      price: "R15,000",
      description: "Volume:20L,500L,1000L. Power 1.5kw-22kw. Grinding fineness:20-25 micron.",
      image: "gallery_gen/8189afbad1bf7d8fc207f24d8838c3cf_390x310.jpg"
    },
    {
      id: 6,
      title: "Stainless steel Peanut roaster machine",
      price: "R40,000",
      description: "Application: Chestnut, peanut, melon seeds, pine nuts, hazelnuts, almonds, sesame, rapeseed, coffee beans and herbs. Capacity:25kg/batch-50kg/batch. Heating type:gas or electric.",
      image: "gallery_gen/01553bfc5f6ceb2e5bd5764bb1a41d11_390x310.jpg"
    },
    {
      id: 7,
      title: "Movable large capacity chaff cutter making machine",
      price: "R7,000",
      description: "For making cattle sheep feed. Capacity:500kg/h-7000kg/h. Final size:10mm-30mm.",
      image: "gallery_gen/6b44f492aaf926fe3349bf693086e9ed_390x310.jpg"
    },
    {
      id: 8,
      title: "1 ton per hour animal feed pellet production line",
      price: "R85,000",
      description: "Includes: 1. crusher and mixer machine; 2. conveyor machine; 3. pellet machine.",
      image: "gallery_gen/7a3167f95dead9c76a1a5e4524d2164a_390x310.jpg"
    },
    {
      id: 9,
      title: "Bag filling machine",
      price: "R12,000",
      description: "Voltage:220v, 2.2kw. Capacity:600-800pcs/h. Bag dimension:15-22cm.",
      image: "gallery_gen/fb21d91b1da1fdc8261e6a0bf754525e_390x310.jpg"
    },
    {
      id: 10,
      title: "Electrical corn shelling and peeling machine",
      price: "R6,000",
      description: "Capacity: 200-1000KG/H. Model Number: HS-860. Damage ratio: ≤0.7%.",
      image: "gallery_gen/dfdcd7f86dd122082c381d5c08cf8263_390x310.jpg"
    },
    {
      id: 11,
      title: "Small model chicken feed pellet making machine",
      price: "R18,000",
      description: "Capacity:300-800kg/h. Final pellets:1-8mm. Power:electric.",
      image: "gallery_gen/4cc302b80177b7efa48f4bf17efc41d0_390x310.jpg"
    },
    {
      id: 12,
      title: "Wood sawdust crusher machine",
      price: "R24,000",
      description: "Raw materials: wood chips, bamboo, rice husk, branches, etc. Final products: less than 5mm. Spare parts: blades.",
      image: "gallery_gen/c702b9bf7fb61d997eab542d700f809a_390x310.jpg"
    },
    {
      id: 13,
      title: "Corn grinder machine",
      price: "R45,000",
      description: "Capacity:1-10T/H. Mold:SFSP56*40. Final pellets size:6mm,8mm,10mm.",
      image: "gallery_gen/002c32cd909b0bd3d95a2a616b3bcf01_390x310.jpg"
    },
    {
      id: 14,
      title: "Single Bucket Milking Machine",
      price: "R15,400",
      description: "Best For Cow/Buffallo/Goat. Rotating (rpm) 1450 rpm. Flow Rate(L/min) 200. Motor Power 0.75KW. Bucket Volume 30L (SS). Net Weight 49KG. Milk Claw Capacity 240cc.",
      image: "gallery_gen/03a863f9502cb1d4051430fd91c3dafb_390x310.jpg"
    },
    {
      id: 15,
      title: "Piston Filling Machines",
      price: "R88,000",
      description: "Manual, Semi-Auto. Filling of liquid or viscous liquid material, such as sauce, tomato paste, cream, honey, jelly, oil, emulsion, peanut butter, ketchup, liquid chocolate, water, juice, milk.",
      image: "gallery_gen/8230bad1a654bd5966bbe94d7b961423_390x310.jpg"
    },
    {
      id: 16,
      title: "Plasma Cutter",
      price: "R95,000",
      description: "ModelZZ-2540G-ST, Input Power Single Phase AC 220V. Approximately 400W Cutting Modes Plasma Cutting.",
      image: "gallery_gen/3173ed361fe19368731471c50177f7ad_390x310.jpg"
    },
    {
      id: 17,
      title: "Fiber Laser Machine 500W",
      price: "R645,000",
      description: "ENGRAVCUT XQL 1325, 500W FIBER LASER CUTTING MACHINE.",
      image: "gallery_gen/0e67dfea88c820837b42d4f300fef21f_390x310.jpg"
    },
    {
      id: 18,
      title: "Water filler, filling machine 4000 bph 500 ml",
      price: "R155,000",
      description: "5 m conveyor belt, New equipment stainless AVI PACK. Fully Automatic Filling Machine.",
      image: "gallery_gen/1f45f784ffed558a69ce1161ce5d5a50_390x310.jpg"
    },
    {
      id: 19,
      title: "1.6 Meter large Format Digital Printer",
      price: "R80,000",
      description: "Print on Vinyl, PVC, Canvas, Paper, Contravision Etc. With Photoprint Rip Software and Titan Jet Print Software.",
      image: "gallery_gen/4940323b1660630d8a6f710dc6d2bc91_390x310.jpg"
    },
    {
      id: 20,
      title: "Chicken Feather Plucking Machines",
      price: "R8,500",
      description: "6 - 8 Bird Chicken Plucker Machine.",
      image: "gallery_gen/eb84df44f58c6ce342bdb2f1ec6b5e9f_390x310.jpg"
    },
    {
      id: 21,
      title: "Bizhub 758 Printer",
      price: "R7,500",
      description: "Printer, copier and scanner all in one with large color touchscreen, high-speed monochrome print/copy output.",
      image: "gallery_gen/241a6811711d90d2b070437e4c431799_390x690.jpg"
    },
    {
      id: 22,
      title: "Peanut Butter Jam Making Machine",
      price: "R35,000",
      description: "This machine can make peanut butter on an industrial scale. Capacity 20 kg per hour.",
      image: "gallery_gen/72ea97debd94eaacdb2a15f0b71a8f53_390x310.jpg"
    }
  ];

  return (
    <div className="machinery">
      {/* Hero Banner */}
      <div className="machinery-hero">
        <img 
          src="gallery_gen/7c91eeb08a9075e01bbbcda4a08ca428_2350x880.png" 
          alt="Machinery Banner" 
          className="machinery-banner"
        />
        <div className="machinery-hero-content">
          <h5 className="machinery-subtitle">Heavy Machinery, Mills and others</h5>
          <h3 className="machinery-inquiry-link">
            <Link to="/contacts" style={{ color: '#ff5100' }}>
              Send Inquiry
            </Link>
          </h3>
        </div>
      </div>

      {/* Machinery Grid */}
      <div className="machinery-grid">
        {machineryItems.map((item) => (
          <div key={item.id} className="machinery-item">
            <div className="machinery-image-container">
              <img 
                src={item.image} 
                alt={item.title}
                style={{cursor: 'pointer'}}
                  onClick={() => openLightbox(item.image, item.title)}
                className="machinery-image"
              />
            </div>
            <div className="machinery-content">
              <h6 className="machinery-price">{item.title}</h6>
              <h3 className="machinery-price">{item.price}</h3>
              <p className="machinery-description">{item.description}</p>
              <h3 className="machinery-inquiry-link">
                <Link to="/contacts" style={{ color: '#ff5100' }}>
                  Send Inquiry
                </Link>
              </h3>
            </div>
          </div>
        ))}{lightbox.isOpen && (
  <div className="lightbox-overlay" onClick={closeLightbox}>
    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
      <button className="lightbox-close" onClick={closeLightbox}>×</button>
      <img src={lightbox.currentImage} alt={lightbox.currentTitle} />
      <p className="lightbox-title">{lightbox.currentTitle}</p>
    </div>
  </div>
)}
      </div>

      {/* Assorted Machines Section */}
      <div className="assorted-machinery">
        <h3 className="assorted-title">Assorted Machines</h3>
        {/* Additional machines can be added here if needed */}
      </div>
    </div>
  );
};

export default Machinery;