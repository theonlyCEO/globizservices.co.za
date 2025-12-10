import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <img 
          src="/gallery_gen/7c91eeb08a9075e01bbbcda4a08ca428_2350x880.png" 
          alt="About Us Banner" 
          className="hero-image"
        />
        <div className="hero-overlay">
          <h2 className="hero-title">
            <span style={{color: 'rgba(250,250,250,1)'}}>About Us</span>
          </h2>
        </div>
      </div>

      {/* Content Section */}
      <div className="about-content">
        <div className="content-wrapper">
          <div className="about-text">
            <h3 className="about-paragraph">
              Global Business Services specialises in solutions for all Machinery/Mills, Storage containers, Generators, Printers, Copy Papers as well as other products that we find profitable. As Wholesalers/Distributors, we deal with a wide range of products. We are distributors of most products and where we do not have the products, we act as Agents to get the products from our Suppliers and sell to the End Buyers. Our services are prompt and very efficient.
            </h3>
            
            <div className="spacing"></div>
            
            <h3 className="about-paragraph">
              We offer deliveries all over South Africa and neighboring countries.
            </h3>
            
            <div className="spacing"></div>
            
            <h3 className="about-paragraph">
              Note that our prices are second to None. Negotiable Payment and Delivery Terms.
            </h3>
            
            <div className="spacing"></div>
            
            <h3 className="about-paragraph">
              Contact us with your needs and we will respond to you within the shortest possible time.
            </h3>
            
            <div className="spacing"></div>
            
            <h3 className="about-paragraph">
              To make our work easy for us, kindly indicate the product you want, the exact delivery address, Contact number/Email and contact person. This will enable us to get back to you with a quotation including delivery and cost without delivery so that you can choose.
            </h3>
            
            <div className="spacing"></div>
            
            <h3 className="about-paragraph">
              Thanks for patronising.​​​
            </h3>
          </div>

          {/* Bottom Banner */}
          <div className="about-bottom-banner">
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

export default AboutUs;