const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Load environment variables
dotenv.config();

const verifySetup = async () => {
  console.log('🔍 Verifying MongoDB Setup...\n');
  
  // Step 1: Check .env file
  console.log('1️⃣ Checking .env file...');
  const envPath = path.join(__dirname, '..', '.env');
  if (fs.existsSync(envPath)) {
    console.log('✅ .env file exists');
    const envContent = fs.readFileSync(envPath, 'utf8');
    if (envContent.includes('MONGODB_URI')) {
      console.log('✅ MONGODB_URI found in .env');
    } else {
      console.log('❌ MONGODB_URI not found in .env');
    }
  } else {
    console.log('❌ .env file not found');
    console.log('💡 Create .env file from env.example');
  }
  
  // Step 2: Check model files
  console.log('\n2️⃣ Checking model files...');
  const modelsDir = path.join(__dirname, 'models');
  const requiredModels = ['User.js', 'Flight.js', 'Hotel.js', 'Package.js', 'Destination.js', 'Place.js', 'Booking.js', 'Payment.js'];
  
  requiredModels.forEach(model => {
    const modelPath = path.join(modelsDir, model);
    if (fs.existsSync(modelPath)) {
      console.log(`✅ ${model} exists`);
    } else {
      console.log(`❌ ${model} missing`);
    }
  });
  
  // Step 3: Test MongoDB connection
  console.log('\n3️⃣ Testing MongoDB connection...');
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_booking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connection successful');
    console.log(`📊 Database: ${mongoose.connection.db.databaseName}`);
    
    // Step 4: Check collections
    console.log('\n4️⃣ Checking collections...');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📁 Found ${collections.length} collections:`);
    collections.forEach(collection => {
      console.log(`   - ${collection.name}`);
    });
    
    // Step 5: Test model loading
    console.log('\n5️⃣ Testing model loading...');
    try {
      const User = require('./models/User');
      console.log('✅ User model loaded successfully');
      
      // Step 6: Test document creation
      console.log('\n6️⃣ Testing document creation...');
      const testUser = new User({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'testpass123',
        phone: '+1-555-0000'
      });
      
      console.log('✅ User object created');
      
      // Step 7: Test document saving
      console.log('\n7️⃣ Testing document saving...');
      const savedUser = await testUser.save();
      console.log('✅ User saved successfully');
      console.log(`🆔 User ID: ${savedUser._id}`);
      
      // Step 8: Test document retrieval
      console.log('\n8️⃣ Testing document retrieval...');
      const foundUser = await User.findById(savedUser._id);
      if (foundUser) {
        console.log('✅ User retrieved successfully');
        console.log(`📧 Email: ${foundUser.email}`);
      } else {
        console.log('❌ User not found');
      }
      
      // Step 9: Clean up test data
      console.log('\n9️⃣ Cleaning up test data...');
      await User.deleteOne({ _id: savedUser._id });
      console.log('✅ Test user deleted');
      
    } catch (modelError) {
      console.error('❌ Model error:', modelError.message);
    }
    
    await mongoose.connection.close();
    console.log('\n📴 Connection closed');
    
  } catch (connectionError) {
    console.error('❌ Connection failed:', connectionError.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Make sure MongoDB is installed and running');
    console.log('2. Check your .env file has correct MONGODB_URI');
    console.log('3. For local MongoDB: mongodb://localhost:27017/travel_booking');
    console.log('4. For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/travel_booking');
  }
  
  console.log('\n🎯 Setup verification complete!');
};

verifySetup(); 