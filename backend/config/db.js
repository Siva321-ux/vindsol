const mongoose = require('mongoose');

/**
 * Connect to MongoDB using Mongoose.
 * URI is read from MONGO_URI env variable, defaulting to localhost.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/vindsol';
  const conn = await mongoose.connect(mongoUri);
  console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
};

module.exports = connectDB;
