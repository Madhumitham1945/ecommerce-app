const Product = require('../models/Product');

class RecommendationEngine {
  static async getRecommendations(userId, currentProductId = null) {
    try {
      // Simple rule-based recommendation system
      let recommendations = [];
      
      if (currentProductId) {
        // "Users who viewed this also viewed" logic
        const currentProduct = await Product.findById(currentProductId);
        if (currentProduct) {
          recommendations = await Product.find({
            category: currentProduct.category,
            _id: { $ne: currentProductId }
          }).limit(4);
        }
      } else {
        // Popular items or new arrivals for new users
        recommendations = await Product.find()
          .sort({ createdAt: -1 })
          .limit(6);
      }

      // Fallback if not enough recommendations
      if (recommendations.length < 4) {
        const fallback = await Product.find({
          _id: { $nin: recommendations.map(p => p._id) }
        }).limit(4 - recommendations.length);
        
        recommendations = [...recommendations, ...fallback];
      }

      return recommendations;
    } catch (error) {
      console.error('Recommendation error:', error);
      return [];
    }
  }

  static async getPersonalizedRecommendations(userPreferences) {
    // Enhanced recommendation based on user behavior
    const { viewedCategories = [], purchaseHistory = [] } = userPreferences;
    
    let query = {};
    
    if (viewedCategories.length > 0) {
      query.category = { $in: viewedCategories };
    }
    
    if (purchaseHistory.length > 0) {
      query._id = { $nin: purchaseHistory };
    }

    return await Product.find(query).limit(6);
  }
}

module.exports = RecommendationEngine;