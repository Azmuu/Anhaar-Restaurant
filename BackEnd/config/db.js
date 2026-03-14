const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/anhaar-restaurant';
  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    if (err.name === 'MongooseServerSelectionError') {
      console.error('Tip: Start MongoDB (e.g. run "mongod") or use MongoDB Atlas and set MONGODB_URI in .env');
    }
    process.exit(1);
  }
};

module.exports = connectDB;
