import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section className="contact-page">
      <div className="container">
        <div style={{textAlign: 'center', width: '100%', marginBottom: '30px'}}>
          <h2>Contact Us</h2>
          <p>We'd love to hear from you! Get in touch with any questions or feedback.</p>
        </div>
        
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px', alignItems: 'center', width: '100%'}}>
          <img src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" alt="Contact Us" />
          
          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name"
              placeholder="Your Name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
            <input 
              type="email" 
              name="email"
              placeholder="Your Email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
            <input 
              type="text" 
              name="subject"
              placeholder="Subject" 
              value={formData.subject}
              onChange={handleChange}
            />
            <textarea 
              name="message"
              placeholder="Your Message" 
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '40px', width: '100%'}}>
          <div style={{textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '10px'}}>
            <span style={{fontSize: '2rem', color: '#ff3366', marginBottom: '10px'}}>📍</span>
            <h4>Our Store</h4>
            <p>123 Fashion Street<br />New York, NY 10001</p>
          </div>
          <div style={{textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '10px'}}>
            <span style={{fontSize: '2rem', color: '#ff3366', marginBottom: '10px'}}>📞</span>
            <h4>Call Us</h4>
            <p>+1 (555) 123-4567<br />Mon-Fri 9AM-6PM EST</p>
          </div>
          <div style={{textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '10px'}}>
            <span style={{fontSize: '2rem', color: '#ff3366', marginBottom: '10px'}}>✉️</span>
            <h4>Email Us</h4>
            <p>support@reactshop.com<br />info@reactshop.com</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;