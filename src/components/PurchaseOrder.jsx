import React, { useState } from 'react';
import './PurchaseOrder.css'; // You'll need to create this CSS file

const PurchaseOrder = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    quantity: '',
    deliveryAddress: '',
    productName: '',
    agreement: '0',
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
    console.log('Purchase order submitted:', formData);
    
    // For now, we'll just show a success message
    setFormSubmitted(true);
    
    // Reset form after submission
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      quantity: '',
      deliveryAddress: '',
      productName: '',
      agreement: '0',
      message: ''
    });

    // Reset success message after 5 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <div className="purchase-order">
      {/* Hero Banner */}
      <div className="purchase-order-hero">
        <img 
          src="gallery_gen/7c91eeb08a9075e01bbbcda4a08ca428_2350x880.png" 
          alt="Purchase Order Banner" 
          className="purchase-order-banner"
        />
        <div className="purchase-order-hero-content">
          <h3 className="purchase-order-title">
            <span style={{ color: 'rgba(255,255,255,1)' }}>Purchase Order</span>
          </h3>
        </div>
      </div>

      <div className="purchase-order-container">
        {/* Order Form Section */}
        <div className="order-form-section">
          <div className="form-wrapper">
            <form className="order-form" onSubmit={handleSubmit}>
              {formSubmitted && (
                <div className="form-success-message">
                  Thank you! Your purchase order has been submitted successfully.
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">Full Names</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  className="form-control"
                  value={formData.fullName}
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
                <label htmlFor="quantity" className="form-label">Qty or Number needed</label>
                <input
                  type="text"
                  id="quantity"
                  name="quantity"
                  className="form-control"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  placeholder="Quantity required"
                />
              </div>

              <div className="form-group">
                <label htmlFor="deliveryAddress" className="form-label">Delivery Address</label>
                <input
                  type="text"
                  id="deliveryAddress"
                  name="deliveryAddress"
                  className="form-control"
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  required
                  placeholder="Your delivery address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="productName" className="form-label">Name of Product</label>
                <input
                  type="text"
                  id="productName"
                  name="productName"
                  className="form-control"
                  value={formData.productName}
                  onChange={handleChange}
                  required
                  placeholder="Product name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="agreement" className="form-label">Agreement</label>
                <select
                  id="agreement"
                  name="agreement"
                  className="form-control"
                  value={formData.agreement}
                  onChange={handleChange}
                  required
                >
                  <option value="0">I have read and Agreed on the Payment and Delivery Terms. Kindly Send the Quotation for Review and Payment.</option>
                </select>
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
                  placeholder="Additional information or special instructions"
                />
              </div>

              <div className="form-submit">
                <button type="submit" className="submit-btn">
                  Send Order
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Order Information Section */}
        <div className="order-info-section">
          <div className="info-card">
            <h3 className="info-title">Important Information</h3>
            <div className="info-content">
              <ul className="info-list">
                <li className="info-item">
                  <strong>Payment Terms:</strong> Payment must be made before delivery.
                </li>
                <li className="info-item">
                  <strong>Delivery Time:</strong> 5-7 working days after payment confirmation.
                </li>
                <li className="info-item">
                  <strong>Delivery Area:</strong> We deliver nationwide across South Africa.
                </li>
                <li className="info-item">
                  <strong>Contact:</strong> For urgent inquiries, call +27656681087 during working hours.
                </li>
                <li className="info-item">
                  <strong>Email Support:</strong> Available 24/7 at sales@globizservices.co.za
                </li>
              </ul>
            </div>
          </div>

          <div className="info-card">
            <h3 className="info-title">Order Process</h3>
            <div className="order-process">
              <div className="process-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4 className="step-title">Submit Order</h4>
                  <p className="step-description">Fill out and submit the purchase order form</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4 className="step-title">Receive Quotation</h4>
                  <p className="step-description">We'll send you a detailed quotation via email</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4 className="step-title">Make Payment</h4>
                  <p className="step-description">Confirm and make payment as per quotation</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4 className="step-title">Delivery</h4>
                  <p className="step-description">Your order will be delivered to your specified address</p>
                </div>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3 className="info-title">Contact Support</h3>
            <div className="contact-support">
              <p className="support-text">
                <strong>Email:</strong> sales@globizservices.co.za
              </p>
              <p className="support-text">
                <strong>Alternative Email:</strong> info.globizservices@gmail.com
              </p>
              <p className="support-text">
                <strong>Phone/WhatsApp:</strong> +27656681087
              </p>
              <p className="support-text">
                <strong>Working Hours:</strong> Mon-Fri 7:00am - 5:30pm, Sat 7:30am - 2:00pm
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;