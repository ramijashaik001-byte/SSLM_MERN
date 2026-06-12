const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  const skip = String(process.env.SKIP_DB || '').toLowerCase() === 'true';

  if (!uri) {
    if (skip) {
      console.warn('MONGODB_URI not set and SKIP_DB=true — skipping DB connection');
      return;
    }

    console.error('Error: MONGODB_URI is not set in .env file');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      // Database name comes from the URI (e.g. .../sslms)
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    console.error('Check that MongoDB is running and MONGODB_URI in .env is correct.');
    if (skip) {
      console.warn('SKIP_DB=true — continuing without a DB connection');
      return;
    }
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});

module.exports = connectDB;
