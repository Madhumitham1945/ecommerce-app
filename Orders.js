import React from 'react';

const Orders = ({ user }) => {
  // Mock orders data
  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 149.99,
      items: [
        { name: 'Wireless Headphones', quantity: 1, price: 149.99 }
      ]
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'Processing',
      total: 89.98,
      items: [
        { name: 'Smart Watch', quantity: 1, price: 89.98 }
      ]
    },
    {
      id: 'ORD-003',
      date: '2024-01-05',
      status: 'Shipped',
      total: 45.99,
      items: [
        { name: 'Phone Case', quantity: 2, price: 22.99 }
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return '#27ae60';
      case 'shipped': return '#3498db';
      case 'processing': return '#f39c12';
      case 'cancelled': return '#e74c3c';
      default: return '#666';
    }
  };

  return (
    <section className="orders-page" style={{ 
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
              My Orders
            </h1>
            <div style={{ 
              color: 'var(--text-light)',
              fontSize: '1.1rem'
            }}>
              Welcome back, {user?.name || 'User'}!
            </div>
          </div>

          {orders.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: 'var(--text-light)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📦</div>
              <h3 style={{ marginBottom: '10px' }}>No Orders Yet</h3>
              <p>You haven't placed any orders yet. Start shopping to see your orders here!</p>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} style={{
                  background: 'var(--bg-light)',
                  padding: '25px',
                  borderRadius: '10px',
                  marginBottom: '20px',
                  border: '1px solid var(--border-color)',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '15px'
                  }}>
                    <div>
                      <h3 style={{ margin: '0 0 5px 0', color: 'var(--text-dark)' }}>
                        Order #{order.id}
                      </h3>
                      <p style={{ 
                        margin: 0, 
                        color: 'var(--text-light)',
                        fontSize: '0.9rem'
                      }}>
                        Placed on {new Date(order.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{
                        background: getStatusColor(order.status),
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        display: 'inline-block',
                        marginBottom: '8px'
                      }}>
                        {order.status}
                      </div>
                      <div style={{
                        fontSize: '1.2rem',
                        fontWeight: '700',
                        color: 'var(--primary-color)'
                      }}>
                        ${order.total.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '15px'
                  }}>
                    <h4 style={{ 
                      margin: '0 0 10px 0',
                      fontSize: '1rem',
                      color: 'var(--text-dark)'
                    }}>
                      Items:
                    </h4>
                    {order.items.map((item, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 0'
                      }}>
                        <span style={{ color: 'var(--text-dark)' }}>
                          {item.name} × {item.quantity}
                        </span>
                        <span style={{ 
                          color: 'var(--text-light)',
                          fontWeight: '600'
                        }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{
                    display: 'flex',
                    gap: '10px',
                    marginTop: '15px'
                  }}>
                    <button style={{
                      padding: '8px 16px',
                      background: 'var(--primary-color)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}>
                      View Details
                    </button>
                    <button style={{
                      padding: '8px 16px',
                      background: 'transparent',
                      color: 'var(--text-dark)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}>
                      Track Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Orders;