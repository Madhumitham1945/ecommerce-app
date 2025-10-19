// src/App.js - Fixed cart overlay
import React, { useState, useEffect } from 'react';
import './App.css';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Promotion from './pages/Promotion';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import Admin from './pages/Admin';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load user and cart from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedCart = localStorage.getItem('cart');
    
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home onShopNow={() => setCurrentPage('products')} />;
      case 'products':
        return <Products onAddToCart={addToCart} />;
      case 'product-detail':
        return <ProductDetail onAddToCart={addToCart} />;
      case 'promotion':
        return <Promotion onShopNow={() => setCurrentPage('products')} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login 
          onLogin={handleLogin} 
          onSwitchToRegister={() => setCurrentPage('register')} 
        />;
      case 'register':
        return <Register 
          onRegister={handleRegister} 
          onSwitchToLogin={() => setCurrentPage('login')} 
        />;
      case 'profile':
        return currentUser ? <Profile user={currentUser} /> : <Home />;
      case 'orders':
        return currentUser ? <Orders user={currentUser} /> : <Home />;
      case 'cart':
        return <Cart 
          cartItems={cart}
          onClose={() => setCurrentPage('home')}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onCheckout={handleCheckout}
        />;
      case 'admin':
        return currentUser?.role === 'admin' ? <Admin /> : <Home />;
      default:
        return <Home onShopNow={() => setCurrentPage('products')} />;
    }
  };

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setCurrentPage('home');
  };

  const handleRegister = (userData) => {
    setCurrentUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setCurrentPage('home');
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty. Add some items before checking out.');
    } else {
      alert(`Thank you for your order! Your total is $${getCartTotal().toFixed(2)}`);
      setCart([]);
      setIsCartOpen(false);
      setCurrentPage('home');
    }
  };

  return (
    <div className="App">
      <div className="top-banner">Free shipping on all US orders over $50</div>
      
      <Header
        currentPage={currentPage}
        currentUser={currentUser}
        cartItemCount={getCartItemCount()}
        onNavigate={(page) => {
          setCurrentPage(page);
          setIsCartOpen(false);
        }}
        onLogout={() => {
          setCurrentUser(null);
          localStorage.removeItem('currentUser');
          setCurrentPage('home');
        }}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        {renderPage()}
      </main>

      {/* Cart Overlay - Fixed styling */}
      {isCartOpen && currentPage !== 'cart' && (
        <div className="cart-overlay active">
          <div className="cart-header">
            <h3>Shopping Cart</h3>
            <button className="close-cart" onClick={() => setIsCartOpen(false)}>✕</button>
          </div>
          
          <div className="cart-content">
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <div className="cart-empty-icon">🛒</div>
                  <p>Your cart is empty</p>
                  <p>Add some items to get started!</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-details">
                      <strong>{item.name}</strong>
                      <div className="cart-item-price">${item.price.toFixed(2)}</div>
                      <div className="cart-item-quantity">
                        <div className="quantity-controls">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            +
                          </button>
                        </div>
                        <button 
                          className="remove-btn" 
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          {cart.length > 0 && (
            <div className="cart-footer">
              <div className="cart-summary">
                <div className="cart-subtotal">
                  <span>Subtotal:</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="cart-shipping">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="cart-total">
                  <span>Total:</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
              </div>
              <button className="btn checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
              <button 
                className="btn btn-secondary" 
                style={{ marginTop: '10px', width: '100%' }}
                onClick={() => {
                  setIsCartOpen(false);
                  setCurrentPage('cart');
                }}
              >
                View Full Cart
              </button>
            </div>
          )}
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;