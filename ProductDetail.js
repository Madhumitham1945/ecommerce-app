// Create pages/ProductDetail.js
import React, { useState, useEffect } from 'react';

const ProductDetail = ({ onAddToCart }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock product data
    const mockProduct = {
      id: 1,
      name: "Summer Dress",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80",
      description: "Beautiful summer dress perfect for warm weather. Made from high-quality cotton with a comfortable fit."
    };
    
    setTimeout(() => {
      setProduct(mockProduct);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '40px' }}>Loading product details...</div>;
  }

  return (
    <section className="product-detail" style={{ padding: '60px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      <div className="product-detail-content" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'center' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: '400px', borderRadius: '10px' }}
        />
        <div className="product-info" style={{ flex: 1, minWidth: '300px' }}>
          <h1>{product.name}</h1>
          <p className="price" style={{ fontSize: '24px', color: '#ff3366', fontWeight: 'bold', margin: '20px 0' }}>
            ${product.price.toFixed(2)}
          </p>
          <p className="description" style={{ lineHeight: '1.6', marginBottom: '30px' }}>
            {product.description}
          </p>
          <button 
            className="btn" 
            onClick={() => onAddToCart(product)}
            style={{ padding: '15px 30px', fontSize: '18px' }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;