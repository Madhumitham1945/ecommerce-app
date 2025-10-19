import { useState, useEffect } from 'react';
import { productAPI } from '../api/api';

const ProductRecommendations = ({ currentProductId, userId }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `/api/recommendations?userId=${userId || 'anonymous'}&currentProductId=${currentProductId || ''}`
        );
        const data = await response.json();
        setRecommendations(data);
      } catch (error) {
        console.error('Failed to fetch recommendations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [currentProductId, userId]);

  if (loading) return <div className="loading">Loading recommendations...</div>;
  if (recommendations.length === 0) return null;

  return (
    <div className="recommendations-section">
      <h3>You Might Also Like</h3>
      <div className="recommendations-grid">
        {recommendations.map(product => (
          <div key={product._id} className="recommendation-card">
            <img src={product.image} alt={product.name} />
            <h4>{product.name}</h4>
            <p>${product.price}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductRecommendations;