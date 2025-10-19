import React, { useState, useRef, useEffect } from 'react';

const Header = ({ currentPage, currentUser, cartItemCount, onNavigate, onLogout, onOpenCart }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleUserClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    setIsDropdownOpen(false);
    onLogout();
  };

  const handleNavigation = (page) => {
    setIsDropdownOpen(false);
    onNavigate(page);
  };

  return (
    <header>
      <div className="logo" onClick={() => onNavigate('home')}>
        React<span>Shop</span>
      </div>
      
      <nav>
        <ul>
          <li><a 
            className={currentPage === 'home' ? 'active' : ''} 
            onClick={() => onNavigate('home')}
          >Home</a></li>
          <li><a 
            className={currentPage === 'products' ? 'active' : ''} 
            onClick={() => onNavigate('products')}
          >Products</a></li>
          <li><a 
            className={currentPage === 'promotion' ? 'active' : ''} 
            onClick={() => onNavigate('promotion')}
          >Promotions</a></li>
          <li><a 
            className={currentPage === 'about' ? 'active' : ''} 
            onClick={() => onNavigate('about')}
          >About</a></li>
          <li><a 
            className={currentPage === 'contact' ? 'active' : ''} 
            onClick={() => onNavigate('contact')}
          >Contact</a></li>
        </ul>
      </nav>

      <div className="auth-section">
        <a href="#" id="cart-btn" onClick={onOpenCart}>
          🛒 Cart <span className="cart-count">{cartItemCount}</span>
        </a>
        
        {currentUser ? (
          <div className="user-menu-container" ref={dropdownRef}>
            <div className="user-profile" onClick={handleUserClick}>
              <div className="user-icon">👤</div>
              <div className="user-name">{currentUser.name || 'User'}</div>
            </div>
            
            <div className={`user-dropdown ${isDropdownOpen ? 'active' : ''}`}>
              <div className="user-info">
                <div className="user-info-header">
                  <div className="user-avatar">
                    {(currentUser.name || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div className="user-details">
                    <strong>
                      {currentUser.name || 'User'} 
                      <span className="admin-badge">
                        {currentUser.role === 'admin' ? 'Admin' : 'User'}
                      </span>
                    </strong>
                    <span>{currentUser.email}</span>
                  </div>
                </div>
              </div>
              
              <div className="dropdown-divider"></div>
              
              <a 
                className="dropdown-item" 
                onClick={() => handleNavigation('profile')}
              >
                <i>👤</i>
                My Profile
              </a>
              
              <a 
                className="dropdown-item" 
                onClick={() => handleNavigation('orders')}
              >
                <i>📦</i>
                My Orders
              </a>
              
              <div className="dropdown-divider"></div>
              
              <a 
                className="dropdown-item logout-btn" 
                onClick={handleLogout}
              >
                <i>🚪</i>
                Logout
              </a>
            </div>
          </div>
        ) : (
          <div className="auth-buttons">
            <button 
              className="auth-btn login-btn" 
              onClick={() => onNavigate('login')}
            >
              Login
            </button>
            <button 
              className="auth-btn register-btn" 
              onClick={() => onNavigate('register')}
            >
              Register
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;