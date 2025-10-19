import React from 'react';

const Admin = () => {
  return (
    <section className="admin-page" style={{ 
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
          <h1 style={{ 
            marginBottom: '30px',
            color: 'var(--text-dark)',
            fontSize: '2.5rem'
          }}>
            Admin Dashboard
          </h1>
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: 'var(--text-light)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>⚙️</div>
            <h3 style={{ marginBottom: '10px' }}>Admin Panel</h3>
            <p>This is the admin dashboard. Add your admin features here.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admin;