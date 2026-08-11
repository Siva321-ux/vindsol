const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas using Mongoose.
 * Reads MONGODB_URI (preferred) or MONGO_URI from env.
 */
const connectDB = async () => {
  const mongoUri =
    process.env.MONGODB_URI ||
    process.env.MONGO_URI ||
    'mongodb://localhost:27017/vindsol';

  const conn = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
};

module.exports = connectDB;
