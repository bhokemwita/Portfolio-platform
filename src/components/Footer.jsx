import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Bhoke's Studio😉</h3>
            <p>Bringing creative ideas to life through innovative design and development.</p>
            <div className="social-links">
              <a href="#">📘</a>
              <a href="#">📷</a>
              <a href="#">🐦</a>
              <a href="#">💼</a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#add-project">Add Project</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📧bhokenatasha810@gmail.com</p> 
            <p>📞 +254 732 685 977</p>
            <p>📍 Nairobi, Kenya</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Bhoke's Studio😉. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;