const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const testConnection = async () => {
  try {
    console.log('🔌 Testing MongoDB connection...');
    console.log('📍 Connection URI:', process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_booking');
    
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_booking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB connection successful!');
    console.log(`📊 Connected to: ${conn.connection.host}`);
    console.log(`🗄️ Database: ${conn.connection.name}`);
    
    // Test database operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📁 Collections found: ${collections.length}`);
    
    if (collections.length > 0) {
      console.log('📋 Collections:');
      collections.forEach(collection => {
        console.log(`  - ${collection.name}`);
      });
    }

    await mongoose.connection.close();
    console.log('📴 Connection closed successfully');
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Make sure MongoDB is installed and running');
    console.log('2. Check your .env file has correct MONGODB_URI');
    console.log('3. For local MongoDB: mongodb://localhost:27017/travel_booking');
    console.log('4. For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/travel_booking');
  }
};

testConnection(); 