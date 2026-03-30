import React from 'react';
import { Link } from 'react-router-dom';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ElectroShop</h3>
            <p>Your trusted source for premium electronics since 2025.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p><MdPhone /> +20 114 549 3298</p>
            <p><MdEmail /> mustafaahmedtlt8@gmail.com</p>
            <p><MdLocationOn /> Minya, Egypt</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/mustafa-ahmed-talaat-57a09b2a3/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
              <a href="https://github.com/MustafaAhmedTalaat" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
              <a href="mailto:mustafaahmedtlt8@gmail.com" aria-label="Email"><MdEmail /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 ElectroShop. All rights reserved.</p>
          <p className="developer">Developed by Eng/ Mustafa Ahmed Talaat</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;