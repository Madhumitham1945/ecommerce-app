// src/pages/Promotion.js
import React from 'react';

const Promotion = ({ onShopNow }) => {
  return (
    <section id="promotion-page" style={{ padding: '60px 20px' }}>
      <h2>Special Promotions</h2>
      <div className="promo-banner">
        <h3>🔥 Buy 1 Get 1 Free on Selected Items</h3>
        <p>Limited time only. Hurry up!</p>
        <button className="btn" onClick={onShopNow}>
          Shop Deals
        </button>
      </div>
      
      <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '40px auto' }}>
        <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
          <h4 style={{ color: '#ff3366' }}>🎉 Summer Sale</h4>
          <p>Up to 50% off on summer collection</p>
        </div>
        <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
          <h4 style={{ color: '#ff3366' }}>🚚 Free Shipping</h4>
          <p>Free shipping on all orders over $50</p>
        </div>
        <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
          <h4 style={{ color: '#ff3366' }}>💳 Easy Returns</h4>
          <p>30-day hassle-free returns</p>
        </div>
      </div>
    </section>
  );
};

export default Promotion;