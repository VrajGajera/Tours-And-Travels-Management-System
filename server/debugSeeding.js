const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const debugSeeding = async () => {
  try {
    console.log('🔍 Debug: Starting database seeding test...');
    console.log('📍 MONGODB_URI:', process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_booking');
    
    // Test connection
    console.log('🔌 Testing connection...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_booking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connection successful!');

    // Test if we can access the database
    console.log('📊 Database name:', mongoose.connection.db.databaseName);
    
    // List collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📁 Existing collections:', collections.map(c => c.name));

    // Test creating a simple document
    console.log('🧪 Testing document creation...');
    
    // Create a simple test collection
    const testCollection = mongoose.connection.db.collection('test');
    
    // Insert a test document
    const result = await testCollection.insertOne({
      test: true,
      message: 'Database is working!',
      timestamp: new Date()
    });
    
    console.log('✅ Test document created with ID:', result.insertedId);
    
    // Find the document
    const found = await testCollection.findOne({ _id: result.insertedId });
    console.log('🔍 Found document:', found);
    
    // Clean up
    await testCollection.deleteOne({ _id: result.insertedId });
    console.log('🧹 Test document cleaned up');

    // Test User model
    console.log('👤 Testing User model...');
    try {
      const User = require('./models/User');
      console.log('✅ User model loaded successfully');
      
      // Test creating a user
      const testUser = new User({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'testpassword',
        phone: '+1-555-0000'
      });
      
      console.log('✅ User object created');
      console.log('📝 User data:', testUser);
      
    } catch (modelError) {
      console.error('❌ User model error:', modelError.message);
    }

    await mongoose.connection.close();
    console.log('📴 Connection closed');
    
  } catch (error) {
    console.error('❌ Debug failed:', error);
    console.error('Stack trace:', error.stack);
  }
};

debugSeeding(); 