
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Information */}
        <div className="footer-section footer-brand">
          <h2>
            Himalaya<span>Mart</span>
          </h2>

          <p>
            Your trusted online shopping destination.
            Discover quality products at affordable prices
            with a convenient shopping experience.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/home">Products</Link></li>
            <li><Link to="/detail-page">Product Details</Link></li>
            <li><Link to="/render">Explore</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-section">
          <h3>Categories</h3>
          <ul>
            <li><a href="/categories/electronics">Electronics</a></li>
            <li><a href="/categories/fashion">Fashion</a></li>
            <li><a href="/categories/home">Home & Kitchen</a></li>
            <li><a href="/categories/beauty">Beauty</a></li>
            <li><a href="/categories/accessories">Accessories</a></li>
          </ul>
        </div>

        
        <div className="footer-section">
          <h3>Customer Support</h3>
          <ul>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/shipping">Shipping Information</a></li>
            <li><a href="/returns">Returns & Refunds</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms & Conditions</a></li>
          </ul>
        </div>

        
        <div className="footer-section">
          <h3>Get in Touch</h3>
          <p>📍 Nepal</p>
          <p>📧 support@himalayamart.com</p>
          <p>📞 +977-984398XX</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} HimalayaMart.
          All Rights Reserved.
        </p>

        <p>Made with ❤️ by Never ScanMe</p>
      </div>

    </footer>
  );
}
