import React, { useState } from 'react';

const Profile = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, New York, NY 10001'
  });

  const handleSave = () => {
    // In a real app, you would save to backend here
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '+1 (555) 123-4567',
      address: '123 Main Street, New York, NY 10001'
    });
    setIsEditing(false);
  };

  return (
    <section className="profile-page" style={{ 
      padding: '40px 20px', 
      minHeight: '80vh',
      background: 'var(--bg-light)'
    }}>
      <div style={{ 
        maxWidth: '800px', 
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
              My Profile
            </h1>
            {!isEditing && (
              <button 
                onClick={() => setIsEditing(true)}
                style={{
                  padding: '10px 20px',
                  background: 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}
              >
                Edit Profile
              </button>
            )}
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '40px',
            alignItems: 'flex-start'
          }}>
            {/* Profile Picture */}
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '15px'
              }}>
                {(user?.name || 'U').charAt(0).toUpperCase()}
              </div>
              {isEditing && (
                <button style={{
                  padding: '8px 16px',
                  background: 'transparent',
                  color: 'var(--primary-color)',
                  border: '1px solid var(--primary-color)',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}>
                  Change Photo
                </button>
              )}
            </div>

            {/* Profile Form */}
            <div style={{ flex: 1 }}>
              <div style={{ 
                display: 'grid', 
                gap: '20px',
                marginBottom: '30px'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-dark)',
                    fontWeight: '600'
                  }}>
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    />
                  ) : (
                    <div style={{
                      padding: '12px',
                      background: 'var(--bg-light)',
                      borderRadius: '5px',
                      color: 'var(--text-dark)'
                    }}>
                      {formData.name}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-dark)',
                    fontWeight: '600'
                  }}>
                    Email Address
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    />
                  ) : (
                    <div style={{
                      padding: '12px',
                      background: 'var(--bg-light)',
                      borderRadius: '5px',
                      color: 'var(--text-dark)'
                    }}>
                      {formData.email}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-dark)',
                    fontWeight: '600'
                  }}>
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    />
                  ) : (
                    <div style={{
                      padding: '12px',
                      background: 'var(--bg-light)',
                      borderRadius: '5px',
                      color: 'var(--text-dark)'
                    }}>
                      {formData.phone}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: 'var(--text-dark)',
                    fontWeight: '600'
                  }}>
                    Address
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      rows="3"
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '5px',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                    />
                  ) : (
                    <div style={{
                      padding: '12px',
                      background: 'var(--bg-light)',
                      borderRadius: '5px',
                      color: 'var(--text-dark)'
                    }}>
                      {formData.address}
                    </div>
                  )}
                </div>
              </div>

              {isEditing && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={handleSave}
                    style={{
                      padding: '12px 24px',
                      background: 'var(--primary-color)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: '600'
                    }}
                  >
                    Save Changes
                  </button>
                  <button 
                    onClick={handleCancel}
                    style={{
                      padding: '12px 24px',
                      background: 'transparent',
                      color: 'var(--text-dark)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '1rem'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;