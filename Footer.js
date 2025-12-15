// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h4>Apexcify Technologys</h4>
          <p>Innovating digital solutions and empowering the next generation of tech talent.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        
        <div className="footer-section">
          <h4>Legal</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>

        <div className="footer-section">
          <h4>Connect</h4>
          <a href="https://www.linkedin.com/search/results/all/?keywords=Apexcify%20Technologys" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#twitter">Twitter</a>
        </div>
      </div>
      <div className="footer-copyright">
        &copy; {currentYear} Apexcify Technologys. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;