// backend/seedProducts.js
const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product'); // Adjust path to your Product model

const sampleProducts = [
  {
    name: "Minimalist Linen Dress",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "clothing",
    description: "Beautiful linen dress for summer",
    inStock: true
  },
  {
    name: "Oversized Cashmere Sweater",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "clothing", 
    description: "Luxurious cashmere sweater",
    inStock: true
  },
  {
    name: "Tailored Wool Trousers",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "clothing",
    description: "Perfectly tailored wool trousers",
    inStock: true
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Add sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products added successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();