import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="wb_container footer">
      <div className="wb_cont_inner">
        <div className="footer-content">
          <div className="copyright">
            <p className="footer-text">
              <span style={{color: 'rgba(6,87,28,1)'}}>© 2018 </span>
              <Link to="http://globizservices.co.za">
                <span style={{color: 'rgba(6,87,28,1)'}}>globizservices.co.za</span>
              </Link>
            </p>
          </div>
          
          <div className="footer-address">
            <p className="footer-text" style={{textAlign: 'center'}}>
              <span style={{color: 'rgba(6,87,28,1)'}}>
                1 Impex Ave, Johannesburg South, Gauteng<br />
                Republic of South Africa
              </span>
            </p>
          </div>
          
          <div className="footer-contact">
            <p className="footer-text" style={{textAlign: 'center'}}>
              <span style={{color: 'rgba(6,87,28,1)'}}>
                sales@globizservices.co.za<br />
                info.globizservices@gmail.com<br />
                Tel/WhatsApp: +27656681087
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;