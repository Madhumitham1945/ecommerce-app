// backend/seed.js
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    
    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@gmail.com',
      password: 'admin123',
      role: 'admin'
    });
    
    await adminUser.save();
    console.log('Admin user created:', adminUser.email);
    
    // Create regular user
    const regularUser = new User({
      name: 'John Doe',
      email: 'user@gmail.com',
      password: 'user123',
      role: 'user'
    });
    
    await regularUser.save();
    console.log('Regular user created:', regularUser.email);
    
    // Sample fashion products (matching your frontend expectations)
    const products = [
      {
        name: 'Minimalist Linen Dress',
        price: 79.99,
        description: 'Elegant linen dress perfect for summer occasions',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        stock: 25
      },
      {
        name: 'Oversized Cashmere Sweater',
        price: 129.99,
        description: 'Luxurious cashmere sweater for cozy comfort',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        stock: 15
      },
      {
        name: 'Tailored Wool Trousers',
        price: 89.99,
        description: 'Professional wool trousers with perfect fit',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        stock: 30
      },
      {
        name: 'Silk Slip Dress',
        price: 149.99,
        description: 'Elegant silk slip dress for special occasions',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1529903384028-929ae5dccdf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        stock: 20
      },
      {
        name: 'Japanese Denim Jacket',
        price: 159.99,
        description: 'Premium Japanese denim jacket with unique wash',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        stock: 18
      },
      {
        name: 'Organic Cotton Jumpsuit',
        price: 69.99,
        description: 'Comfortable organic cotton jumpsuit for everyday wear',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        stock: 35
      }
    ];
    
    await Product.insertMany(products);
    console.log('All 6 fashion products created successfully');
    
    console.log('\n=== Demo Credentials ===');
    console.log('Admin: admin@gmail.com / admin123');
    console.log('User: user@gmail.com / user123');
    
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();