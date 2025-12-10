import React, { useState } from 'react';
import './Contacts.css'; // You'll need to create this CSS file

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    product: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    
    // For now, we'll just show a success message
    setFormSubmitted(true);
    
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      product: '',
      message: ''
    });

    // Reset success message after 5 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  const contactInfo = {
    address: "1 Impex Ave, Johannesburg South, Gauteng, South Africa",
    email1: "sales@globizservices.co.za",
    email2: "info.globizservices@gmail.com",
    phone: "+27656681087",
    hours: {
      weekdays: "Monday - Friday: 7:00 am - 17:30 pm",
      saturday: "Saturday: 7:30 am - 14:00 pm",
      sunday: "Sunday: On Appointment or Call"
    }
  };

  return (
    <div className="contacts">
      {/* Hero Banner */}
      <div className="contacts-hero">
        <img 
          src="gallery_gen/7c91eeb08a9075e01bbbcda4a08ca428_2350x880.png" 
          alt="Contacts Banner" 
          className="contacts-banner"
        />
        <div className="contacts-hero-content">
          <h3 className="contacts-title">
            <span style={{ color: 'rgba(255,255,255,1)' }}>Contact Us</span>
          </h3>
        </div>
      </div>

      <div className="contacts-container">
        {/* Contact Form Section */}
        <div className="contact-form-section">
          <div className="form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              {formSubmitted && (
                <div className="form-success-message">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">E-mail</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Your email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="form-label">Tel/WhatsApp</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="address" className="form-label">Delivery Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  className="form-control"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="Your delivery address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="product" className="form-label">Name of Product</label>
                <input
                  type="text"
                  id="product"
                  name="product"
                  className="form-control"
                  value={formData.product}
                  onChange={handleChange}
                  required
                  placeholder="Product you're interested in"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control form-textarea"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message or inquiry"
                />
              </div>

              <div className="form-submit">
                <button type="submit" className="submit-btn">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="contact-info-section">
          <div className="info-card">
            <h3 className="info-title">Address</h3>
            <p className="info-text">{contactInfo.address}</p>
          </div>

          <div className="info-card">
            <h3 className="info-title">Information</h3>
            <p className="info-text">
              {contactInfo.email1}<br />
              {contactInfo.email2}<br />
              Tel/WhatsApp: {contactInfo.phone}
            </p>
          </div>

          <div className="info-card">
            <h3 className="info-title">Opening Hours</h3>
            <p className="info-text">
              {contactInfo.hours.weekdays}<br />
              {contactInfo.hours.saturday}<br />
              {contactInfo.hours.sunday}
            </p>
          </div>

          <div className="info-notice">
            <h3 className="notice-title">
              Contact us on Email 24/7. Calls only during working hours.
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;