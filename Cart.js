// pages/Cart.js
import React from 'react';

const Cart = ({ cartItems, onClose, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <section className="cart-page" style={{ 
      padding: '40px 20px', 
      minHeight: '80vh',
      background: 'var(--bg-light)'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '15px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '30px',
            paddingBottom: '20px',
            borderBottom: '2px solid var(--border-color)'
          }}>
            <h1 style={{ 
              margin: 0, 
              color: 'var(--text-dark)',
              fontSize: '2.5rem'
            }}>
              Shopping Cart
            </h1>
            <button 
              onClick={onClose}
              className="btn btn-secondary"
              style={{
                padding: '12px 24px',
                background: 'transparent',
                color: 'var(--text-dark)',
                border: '2px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'var(--transition)'
              }}
            >
              Continue Shopping
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: 'var(--text-light)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛒</div>
              <h3 style={{ marginBottom: '10px', color: 'var(--text-dark)' }}>Your cart is empty</h3>
              <p style={{ marginBottom: '30px' }}>Add some items to get started!</p>
              <button 
                className="btn"
                onClick={onClose}
                style={{
                  padding: '12px 30px',
                  background: 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--border-radius)',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  fontWeight: '600'
                }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px', alignItems: 'start' }}>
              {/* Cart Items List */}
              <div>
                <h3 style={{ 
                  marginBottom: '20px', 
                  color: 'var(--text-dark)',
                  fontSize: '1.5rem'
                }}>
                  Items ({cartItems.reduce((count, item) => count + item.quantity, 0)})
                </h3>
                <div className="cart-items-list">
                  {cartItems.map((item, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      gap: '20px',
                      padding: '25px',
                      background: 'var(--bg-light)',
                      borderRadius: '12px',
                      marginBottom: '15px',
                      border: '1px solid var(--border-color)',
                      transition: 'var(--transition)'
                    }}>
                      <div style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        background: '#f5f5f5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <img 
                          src={item.image} 
                          alt={item.name}
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover' 
                          }} 
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ 
                          margin: '0 0 10px 0', 
                          color: 'var(--text-dark)',
                          fontSize: '1.2rem'
                        }}>
                          {item.name}
                        </h4>
                        <div style={{ 
                          fontSize: '1.3rem', 
                          fontWeight: '700',
                          color: 'var(--primary-color)',
                          marginBottom: '15px'
                        }}>
                          ${item.price.toFixed(2)}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'center',
                            background: 'white',
                            borderRadius: '25px',
                            padding: '4px',
                            border: '1px solid var(--border-color)'
                          }}>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                border: 'none',
                                background: 'var(--bg-light)',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                transition: 'var(--transition)'
                              }}
                              onMouseOver={(e) => e.target.style.background = 'var(--primary-color)'}
                              onMouseOut={(e) => e.target.style.background = 'var(--bg-light)'}
                            >
                              -
                            </button>
                            <span style={{ 
                              minWidth: '40px', 
                              textAlign: 'center',
                              fontWeight: '600',
                              color: 'var(--text-dark)'
                            }}>
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                border: 'none',
                                background: 'var(--bg-light)',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                transition: 'var(--transition)'
                              }}
                              onMouseOver={(e) => e.target.style.background = 'var(--primary-color)'}
                              onMouseOut={(e) => e.target.style.background = 'var(--bg-light)'}
                            >
                              +
                            </button>
                          </div>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            style={{
                              padding: '8px 16px',
                              background: 'transparent',
                              color: 'var(--primary-color)',
                              border: '1px solid var(--primary-color)',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '0.9rem',
                              fontWeight: '500',
                              transition: 'var(--transition)'
                            }}
                            onMouseOver={(e) => {
                              e.target.style.background = 'var(--primary-color)';
                              e.target.style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                              e.target.style.background = 'transparent';
                              e.target.style.color = 'var(--primary-color)';
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div style={{ 
                        fontSize: '1.4rem', 
                        fontWeight: '700',
                        color: 'var(--text-dark)',
                        textAlign: 'right',
                        minWidth: '100px'
                      }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div style={{
                background: 'var(--bg-light)',
                padding: '30px',
                borderRadius: '12px',
                height: 'fit-content',
                border: '1px solid var(--border-color)',
                position: 'sticky',
                top: '20px'
              }}>
                <h3 style={{ 
                  marginBottom: '25px', 
                  color: 'var(--text-dark)',
                  fontSize: '1.5rem',
                  textAlign: 'center'
                }}>
                  Order Summary
                </h3>
                <div style={{ marginBottom: '25px' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '15px',
                    paddingBottom: '15px',
                    borderBottom: '1px solid var(--border-color)'
                  }}>
                    <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>Subtotal:</span>
                    <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>${getCartTotal().toFixed(2)}</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '15px'
                  }}>
                    <span style={{ color: 'var(--text-light)' }}>Shipping:</span>
                    <span style={{ color: 'var(--text-light)' }}>Free</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px',
                    paddingTop: '15px',
                    borderTop: '2px solid var(--border-color)',
                    fontSize: '1.3rem',
                    fontWeight: '700'
                  }}>
                    <span style={{ color: 'var(--text-dark)' }}>Total:</span>
                    <span style={{ color: 'var(--primary-color)' }}>
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={onCheckout}
                  className="btn checkout-btn"
                  style={{
                    width: '100%',
                    padding: '16px',
                    background: 'var(--primary-color)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 'var(--border-radius)',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    transition: 'var(--transition)',
                    marginBottom: '15px'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Proceed to Checkout
                </button>
                <p style={{ 
                  textAlign: 'center', 
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  margin: 0
                }}>
                  Free shipping & returns
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Cart;