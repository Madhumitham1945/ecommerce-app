// src/components/Hero.js
import React, { useState, useEffect } from 'react';

const Hero = ({ onShopNow }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Spring / Summer Collection 2024",
      subtitle: "Get up to 30% Off New Arrivals"
    },
    {
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Men's Fashion",
      subtitle: "Discover the Latest Trends"
    },
    {
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      title: "Accessories",
      subtitle: "Complete Your Look"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero">
      <div className="slideshow-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          ></div>
        ))}
      </div>
      
      <div className="slideshow-indicators">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></div>
        ))}
      </div>
      
      <div className="hero-overlay">
        <h4>{slides[currentSlide].title}</h4>
        <h1>{slides[currentSlide].subtitle}</h1>
        <button className="btn" onClick={onShopNow}>Shop Now</button>
      </div>
    </section>
  );
};

export default Hero;