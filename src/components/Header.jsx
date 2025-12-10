import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close menu when clicking outside or on link
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.main-navigation') && !event.target.closest('.menu-toggle')) {
        closeMenu();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Close menu on route change
  useEffect(() => {
    closeMenu();
  }, [location]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  return (
    <header className="wb_container header">
      <div className="wb_cont_inner">
        {/* Top Row - Logo, Contact Info, and Menu Toggle */}
        <div className="header-top">
          <div className="logo-section">
            <div className="logo-image">
              <img 
                src="/gallery_gen/eebf7b375c4ecc199633a18a47e86aaa_64x64.png" 
                alt="GBS Logo" 
              />
            </div>
            <div className="company-name">
              <h3>
                <strong>
                  <Link to="/">
                    <span style={{color: 'rgba(6,87,28,1)'}}>
                      Global Business Services
                    </span>
                  </Link>
                </strong>
              </h3>
            </div>
          </div>
          
          <div className="contact-info">
            <p>sales@globizservices.co.za</p>
            <p>info.globizservices@gmail.com</p>
            <p>Tel/WhatsApp: +27656681087</p>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className={`menu-icon ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
        
        {/* Navigation Menu */}
        <nav className={`main-navigation ${isMenuOpen ? 'open' : ''}`}>
          <ul className="hmenu">
            <li className={isActive('/') ? 'active' : ''}>
              <Link to="/" onClick={closeMenu}>Home</Link>
            </li>
            <li className={isActive('/about-us') ? 'active' : ''}>
              <Link to="/about-us" onClick={closeMenu}>About us</Link>
            </li>
            <li className={isActive('/buy-procedure') ? 'active' : ''}>
              <Link to="/buy-procedure" onClick={closeMenu}>Buy Procedure</Link>
            </li>
            <li className={isActive('/storage-containers') ? 'active' : ''}>
              <Link to="/storage-containers" onClick={closeMenu}>Storage containers</Link>
            </li>
            <li className={isActive('/diesel-generators') ? 'active' : ''}>
              <Link to="/diesel-generators" onClick={closeMenu}>Diesel Generators</Link>
            </li>
            <li className={isActive('/machinery') ? 'active' : ''}>
              <Link to="/machinery" onClick={closeMenu}>Machinery</Link>
            </li>
            <li className={isActive('/contacts') ? 'active' : ''}>
              <Link to="/contacts" onClick={closeMenu}>Contacts</Link>
            </li>
          </ul>
        </nav>
        
        {/* Order Button - Hidden on Mobile
        <div className="order-button">
          <h3>
            <Link to="/purchase-order">
              <span style={{color: '#ff5100'}}>Place your order Now</span>
            </Link>
          </h3>
        </div> */}
      </div>
    </header>
  );
};

export default Header;