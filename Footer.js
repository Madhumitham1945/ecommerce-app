import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* INFORMATION Section */}
        <div className="footer-section">
          <h4 className="footer-title">INFORMATION</h4>
          <ul className="footer-links">
            <li><a href="#events">Events</a></li>
            <li><a href="#api">API</a></li>
            <li><a href="#team">Our Team</a></li>
            <li><a href="#tutorials">Website Tutorials</a></li>
            <li><a href="#sale">Upcoming Sale</a></li>
            <li><a href="#third-party">Third Party</a></li>
            <li><a href="#launches">New Launches</a></li>
            <li><a href="#lectures">Video Lectures</a></li>
          </ul>
        </div>

        {/* RESOURCES Section */}
        <div className="footer-section">
          <h4 className="footer-title">RESOURCES</h4>
          <ul className="footer-links">
            <li><a href="#documentation">Documentation</a></li>
            <li><a href="#help-center">Help Center</a></li>
            <li><a href="#community">Community</a></li>
            <li><a href="#support">Support</a></li>
            <li><a href="#developers">Developers</a></li>
            <li><a href="#partners">Partners</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#status">Status</a></li>
          </ul>
        </div>

        {/* SOCIAL Section */}
        <div className="footer-section">
          <h4 className="footer-title">SOCIAL</h4>
          <div className="social-links">
            <a href="#" className="social-link">
              <span className="social-icon">📘</span>
              <span>Facebook</span>
            </a>
            <a href="#" className="social-link">
              <span className="social-icon">📷</span>
              <span>Instagram</span>
            </a>
            <a href="#" className="social-link">
              <span className="social-icon">🐦</span>
              <span>Twitter</span>
            </a>
            <a href="#" className="social-link">
              <span className="social-icon">💼</span>
              <span>LinkedIn</span>
            </a>
            <a href="#" className="social-link">
              <span className="social-icon">📺</span>
              <span>YouTube</span>
            </a>
            <a href="#" className="social-link">
              <span className="social-icon">💬</span>
              <span>Discord</span>
            </a>
          </div>
        </div>

        {/* CONTACT US Section */}
        <div className="footer-section">
          <h4 className="footer-title">CONTACT US</h4>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📌</span>
              <div className="contact-text">
                <span>New South Block, Phase 8B,</span>
                <span>160055</span>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>909090XXXX</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📎</span>
              <span>xyzdemomail@gmail.com</span>
            </div>
          </div>
          
          {/* Newsletter Subscription */}
          <div className="newsletter">
            <p>Subscribe to our newsletter</p>
            <div className="newsletter-input">
              <input type="email" placeholder="Enter your email" />
              <button className="subscribe-btn">Subscribe</button>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">
            © 2024 ShopEasy. All rights reserved.
          </p>
          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;