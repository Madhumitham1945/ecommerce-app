// pages/About.js - Remove the CSS import
import React from 'react';

const About = () => {
  return (
    <section id="about-page" className="about-page" style={{ padding: '60px 20px' }}>
      <img src="https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="About ShopEasy" />
      <div>
        <h2>About ShopEasy</h2>
        <p>Welcome to ShopEasy, your premier destination for fashion-forward clothing and accessories.</p>
        <p>Our mission is to empower individuals to express their unique style through our carefully curated collections.</p>
        
        <div className="about-features">
          <div className="feature">
            <i className="fas fa-shipping-fast"></i>
            <h4>Fast Shipping</h4>
            <p>Free shipping on orders over $50</p>
          </div>
          <div className="feature">
            <i className="fas fa-shield-alt"></i>
            <h4>Quality Guarantee</h4>
            <p>30-day return policy</p>
          </div>
          <div className="feature">
            <i className="fas fa-headset"></i>
            <h4>24/7 Support</h4>
            <p>Always here to help you</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;