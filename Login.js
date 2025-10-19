// pages/Login.js
import React, { useState } from 'react';
import { userAPI } from '../api/api';

const Login = ({ onLogin, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      // Call your backend API
      const response = await userAPI.login(formData.email, formData.password);
      
      const userData = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: response.user.role,
        token: response.token // If you're using JWT
      };
      
      onLogin(userData);
      setFormData({ email: '', password: '' });
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page" style={{ padding: '40px 20px', minHeight: '80vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <div className="auth-container" style={{ maxWidth: '400px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <h2>Login to Your Account</h2>
        
        {error && (
          <div style={{ 
            background: '#ffebee', 
            color: '#c62828',
            padding: '12px',
            borderRadius: '5px',
            marginBottom: '20px',
            border: '1px solid #ffcdd2'
          }}>
            {error}
          </div>
        )}

        <div style={{ 
          background: '#e3f2fd', 
          padding: '12px', 
          borderRadius: '5px', 
          marginBottom: '20px',
          fontSize: '14px',
          borderLeft: '4px solid #2196f3'
        }}>
          <strong>Backend Connected!</strong><br />
          Server running on port 5001
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#555', fontWeight: '500' }}>Email</label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your email" 
              required 
              disabled={loading}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px', boxSizing: 'border-box' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#555', fontWeight: '500' }}>Password</label>
            <input 
              type="password" 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter your password" 
              required 
              disabled={loading}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px', boxSizing: 'border-box' }}
            />
          </div>
          <button 
            type="submit" 
            className="btn" 
            style={{width: '100%'}}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          Don't have an account? <span style={{ color: '#ff3366', cursor: 'pointer' }} onClick={onSwitchToRegister}>Register here</span>
        </div>
      </div>
    </section>
  );
};

export default Login;