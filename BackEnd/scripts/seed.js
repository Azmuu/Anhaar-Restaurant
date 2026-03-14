require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const MenuItem = require('../models/MenuItem');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/anhaar-restaurant';

const CONNECTION_HELP = `
Could not connect to MongoDB. Please either:

1) Start MongoDB locally:
   - Windows: run "mongod" or start the MongoDB service.
   - Or install MongoDB: https://www.mongodb.com/try/download/community

2) Use MongoDB Atlas (free cloud DB):
   - Create a cluster at https://www.mongodb.com/cloud/atlas
   - Get your connection string and set MONGODB_URI in .env
   - Example: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/anhaar-restaurant
`;

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  } catch (err) {
    if (err.name === 'MongooseServerSelectionError' || err.message?.includes('timed out')) {
      console.error('MongoDB connection timed out.');
      console.error(CONNECTION_HELP);
    } else {
      console.error('MongoDB connection failed:', err.message);
      console.error(CONNECTION_HELP);
    }
    process.exit(1);
  }
  const existing = await User.findOne({ email: 'admin@anhaar.com' });
  if (existing) {
    console.log('Admin user already exists. Skipping seed.');
    await mongoose.disconnect();
    return;
  }
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@anhaar.com',
    password: 'admin123',
    role: 'admin',
  });
  console.log('Created admin:', admin.email);

  const categories = await Category.insertMany([
    { name: 'Breakfast', slug: 'breakfast', order: 1 },
    { name: 'Soups', slug: 'soups', order: 2 },
    { name: 'Pasta', slug: 'pasta', order: 3 },
    { name: 'Main', slug: 'main', order: 4 },
  ]);
  console.log('Created categories:', categories.length);

  await MenuItem.insertMany([
    { name: 'Tasty Vegetable Salad', description: 'Healthy Diet', price: 17.99, category: categories[0]._id, dietary: 'veg' },
    { name: 'Original Chess Meat Burger With Chips', description: 'Classic burger', price: 12.99, category: categories[0]._id, dietary: 'non-veg' },
    { name: 'Tomato Soup', description: 'Fresh tomato soup', price: 6.99, category: categories[1]._id, dietary: 'veg' },
    { name: 'Spaghetti Carbonara', description: 'Creamy pasta', price: 14.99, category: categories[2]._id, dietary: 'non-veg' },
    { name: 'Grilled Chicken Main', description: 'Main course', price: 18.99, category: categories[3]._id, dietary: 'non-veg', discountPercent: 20 },
  ]);
  console.log('Created menu items.');
  await mongoose.disconnect();
  console.log('Seed done.');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
