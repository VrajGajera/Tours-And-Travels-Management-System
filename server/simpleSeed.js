const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load environment variables
dotenv.config();

const simpleSeed = async () => {
  try {
    console.log('🌱 Simple seeding test...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_booking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Test User model only
    console.log('👤 Testing User model...');
    const User = require('./models/User');
    
    // Clear existing users
    await User.deleteMany({});
    console.log('🗑️ Cleared existing users');
    
    // Create a simple user
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const testUser = new User({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: hashedPassword,
      phone: '+1-555-0123',
      isAdmin: false
    });
    
    console.log('📝 User object created:', testUser);
    
    // Save the user
    const savedUser = await testUser.save();
    console.log('✅ User saved successfully!');
    console.log('🆔 User ID:', savedUser._id);
    console.log('📧 User email:', savedUser.email);
    
    // Verify user was saved
    const foundUser = await User.findOne({ email: 'john@example.com' });
    console.log('🔍 Found user:', foundUser ? 'YES' : 'NO');
    
    if (foundUser) {
      console.log('📋 User details:', {
        id: foundUser._id,
        name: foundUser.firstName + ' ' + foundUser.lastName,
        email: foundUser.email,
        isAdmin: foundUser.isAdmin
      });
    }
    
    // Count users
    const userCount = await User.countDocuments();
    console.log('📊 Total users in database:', userCount);
    
    await mongoose.connection.close();
    console.log('📴 Connection closed');
    
  } catch (error) {
    console.error('❌ Simple seeding failed:', error.message);
    console.error('Stack trace:', error.stack);
  }
};

simpleSeed(); 