import React from "react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">
            <span className="footer-logo">🛍️</span> Abunus Online Shopping
          </h3>
          <p className="footer-description">
            Your trusted online shopping destination for quality products. 
            Shop with confidence and enjoy fast delivery, secure payments, 
            and exceptional customer service. We bring the best shopping 
            experience right to your doorstep.
          </p>
          <div className="footer-social">
            <a href="https://twitter.com/abunusshopping" target="_blank" rel="noopener noreferrer" className="social-link">
              <span className="social-icon">🐦</span> Twitter
            </a>
            <a href="https://instagram.com/abunusshopping" target="_blank" rel="noopener noreferrer" className="social-link">
              <span className="social-icon">📷</span> Instagram
            </a>
            <a href="https://linkedin.com/company/abunusshopping" target="_blank" rel="noopener noreferrer" className="social-link">
              <span className="social-icon">💼</span> LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#cart">Shopping Cart</a></li>
            <li><a href="#help">Help & Support</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Payment Methods</h4>
          <ul className="footer-links">
            <li>📱 Telebirr</li>
            <li>🏦 CBE Bank</li>
            <li>💳 PayPal</li>
            <li>🔄 Bank Transfer</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Contact & Support</h4>
          <ul className="footer-contact">
            <li>
              <a href="mailto:abunuwudu@gmail.com">📧 abunuwudu@gmail.com</a>
            </li>
            <li>
              <a href="tel:+251925179375">📞 +251 925 179 375</a>
            </li>
            <li>📍 Addis Ababa, Ethiopia</li>
            <li>🕒 Hours: Mon-Sat 9AM - 8PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copyright">
          <p>
            &copy; {currentYear} <strong>Abunus Online Shopping</strong>. All rights reserved.
          </p>
          <p className="footer-disclaimer">
            This website is operated by Abunus Shopping Platform. 
            All product names, trademarks, and registered trademarks are property of their respective owners.
          </p>
        </div>
        <div className="footer-legal">
          <a href="#privacy">Privacy Policy</a>
          <span> | </span>
          <a href="#terms">Terms of Service</a>
          <span> | </span>
          <a href="#shipping">Shipping Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
