// src/pages/Products.js
import React, { useState, useEffect } from 'react';
import { productAPI } from '../api/api';

const Products = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('🔄 Products useEffect running - Connecting to backend');
    
    const fetchProducts = async () => {
      try {
        console.log('📡 Fetching products from backend...');
        const data = await productAPI.getAllProducts();
        console.log('✅ Products fetched from backend:', data);
        
        if (data && data.length > 0) {
          setProducts(data);
        } else {
          console.log('📦 No products from backend, using fallback data');
          // Fallback to mock data if backend returns empty
          setProducts(getFallbackProducts());
        }
      } catch (err) {
        console.error('❌ Error fetching products from backend:', err);
        setError('Failed to load products from server');
        // Use fallback data if API fails
        setProducts(getFallbackProducts());
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Fallback products in case backend is not available
  const getFallbackProducts = () => {
    return [
      {
        _id: 1,
        name: "Minimalist Linen Dress",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 2,
        name: "Oversized Cashmere Sweater",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 3,
        name: "Tailored Wool Trousers",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 4,
        name: "Silk Slip Dress",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1529903384028-929ae5dccdf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 5,
        name: "Japanese Denim Jacket",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 6,
        name: "Organic Cotton Jumpsuit",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      }
    ];
  };

  console.log('🎨 Products component rendering, loading:', loading, 'products count:', products.length);

  if (loading) {
    return (
      <section style={{ padding: '60px 20px', textAlign: 'center', minHeight: '50vh' }}>
        <h2>Our Collection</h2>
        <div style={{ 
          fontSize: '18px', 
          color: '#666', 
          marginTop: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px'
        }}>
          <div>🔄 Connecting to backend...</div>
          <div style={{ 
            fontSize: '14px', 
            color: '#888',
            background: '#f5f5f5',
            padding: '8px 16px',
            borderRadius: '20px'
          }}>
            Server: localhost:5001
          </div>
        </div>
      </section>
    );
  }

  if (error && products.length === 0) {
    return (
      <section style={{ padding: '60px 20px', textAlign: 'center', minHeight: '50vh' }}>
        <h2>Our Collection</h2>
        <div style={{ 
          background: '#ffebee', 
          color: '#c62828',
          padding: '20px',
          borderRadius: '10px',
          margin: '20px auto',
          maxWidth: '500px'
        }}>
          <h3>Connection Issue</h3>
          <p>{error}</p>
          <p style={{ fontSize: '14px', marginTop: '10px' }}>
            Using demo products. Make sure your backend is running on port 5001.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="products-page" style={{ padding: '60px 20px', minHeight: '100vh' }}>
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>Curated Collection</h2>
        
        {/* Connection Status */}
        <div style={{ 
          textAlign: 'center', 
          color: error ? '#ff6b35' : '#27ae60', 
          marginBottom: '20px', 
          fontSize: '14px',
          background: error ? '#fff3e0' : '#e8f5e8',
          padding: '10px',
          borderRadius: '8px',
          maxWidth: '400px',
          margin: '0 auto 30px auto'
        }}>
          {error ? (
            <>⚠️ Using demo data - {error}</>
          ) : (
            <>✅ Connected to backend - Real products loaded</>
          )}
        </div>
        
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px', fontSize: '18px' }}>
          Discover timeless pieces and modern essentials
        </p>
        
        {products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h3>No products found</h3>
            <p>Please check back later</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <div key={product._id || product.id} className="product">
                <div style={{ 
                  position: 'relative', 
                  overflow: 'hidden', 
                  borderRadius: '10px',
                  height: '250px',
                  backgroundColor: '#f8f9fa'
                }}>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onError={(e) => {
                      console.log('❌ Image failed to load:', product.name);
                      e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <h3 style={{ margin: '15px 0 10px', fontSize: '16px', lineHeight: '1.4' }}>
                  {product.name}
                </h3>
                <p style={{ color: '#ff3366', fontWeight: 'bold', fontSize: '18px', margin: '10px 0' }}>
                  ${product.price.toFixed(2)}
                </p>
                <button 
                  className="btn add-cart" 
                  onClick={() => {
                    console.log('🛒 Adding to cart:', product.name);
                    // Ensure product has an id field for cart operations
                    const cartProduct = {
                      ...product,
                      id: product._id || product.id
                    };
                    onAddToCart(cartProduct);
                  }}
                  style={{ 
                    background: 'linear-gradient(135deg, #ff3366, #ff6b9d)',
                    border: 'none',
                    width: '100%',
                    marginTop: '10px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;