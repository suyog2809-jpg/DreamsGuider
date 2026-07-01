const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dreamsguider';
    
    // We set a timeout so it doesn't block server startup if MongoDB is not running locally
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000
    });
    console.log('MongoDB connected successfully.');
    return true;
  } catch (err) {
    console.warn('⚠️ MongoDB connection failed. Backend is running in MOCK/IN-MEMORY DATABASE mode.');
    console.warn('To use a real database, ensure MongoDB is running and set the MONGODB_URI environment variable.');
    return false;
  }
};

module.exports = connectDB;
