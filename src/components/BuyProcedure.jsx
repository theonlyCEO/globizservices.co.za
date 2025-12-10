import React from 'react';
import { Link } from 'react-router-dom';
import './BuyProcedure.css';

const BuyProcedure = () => {
  return (
    <div className="buy-procedure-page">
      {/* Hero Section */}
      <div className="procedure-hero">
        <img 
          src="/gallery_gen/7c91eeb08a9075e01bbbcda4a08ca428_2350x880.png" 
          alt="Buy Procedure Banner" 
          className="hero-image"
        />
        <div className="hero-overlay">
          <h2 className="hero-title">
            <span style={{color: 'rgba(252,249,252,1)'}}>Buy Procedure</span>
          </h2>
        </div>
      </div>

      {/* Content Section */}
      <div className="procedure-content">
        <div className="content-wrapper">
          <div className="procedure-text">
            {/* General Pricing Section */}
            <div className="procedure-section">
              <h3 className="section-title">
                <strong>General Pricing</strong>
              </h3>
              <div className="section-content">
                All Products listed will have a price listing next to their picture. All prices are firm and non-negotiable. We offer good discounts for large purchases.
                <br /><br />
                Please note that verbal pricing overrides any prices listed on this web site. While we make every effort to make sure our listings are accurate, typographic errors for prices listed on the web site will not be honored. Please email us to confirm pricing.
              </div>
            </div>

            <div className="section-spacing"></div>

            {/* Deposits Section */}
            <div className="procedure-section">
              <h3 className="section-title">Deposits</h3>
              <div className="section-content">
                Deposits will be accepted once buyer has agreed on price after choosing the product type.
              </div>
            </div>

            <div className="section-spacing"></div>

            {/* Payments Section */}
            <div className="procedure-section">
              <h3 className="section-title">Payments</h3>
              <div className="section-content">
                We do not accept personal checks! We accept EFT and cash deposits only.
                <br /><br />
                If you speak to us and agree to purchase any of our products, you must Send us your full names, phone number and exact delivery address so that we can send you the invoice. You then have to make payment so that we can schedule delivery. Payments for most products are done 100% upfront. In exceptional cases, we accept a 50% deposit and balance against delivery.
              </div>
            </div>

            <div className="section-spacing"></div>

            {/* Delivery Information */}
            <div className="procedure-section">
              <div className="section-content">
                All Prices exclude delivery. Delivery costs will be calculated and communicated to buyer; but we assure you of quality service and considerate prices.
              </div>
            </div>

            <div className="section-spacing"></div>

            {/* Closing Note */}
            <div className="procedure-section">
              <div className="closing-note">
                Thanks for patronising as we look forward to a successful business relationship with you!
              </div>
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="procedure-bottom-banner">
            <img 
              src="/gallery_gen/7c91eeb08a9075e01bbbcda4a08ca428_2350x880.png" 
              alt="Bottom Banner" 
              className="bottom-banner-image"
            />
          </div>

          {/* Inquiry Button */}
          <div className="inquiry-section">
            <h3>
              <Link to="/contacts">
                <span style={{color: '#ff5100'}}>Send Inquiry</span>
              </Link>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyProcedure;