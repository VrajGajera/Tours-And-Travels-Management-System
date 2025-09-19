// Test Email Configuration
require('dotenv').config();
const emailService = require('./server/services/emailService');

async function testEmail() {
  console.log('🧪 Testing Email Configuration...\n');
  
  // Check environment variables
  console.log('📧 Email Configuration:');
  console.log('EMAIL_HOST:', process.env.EMAIL_HOST || 'NOT SET');
  console.log('EMAIL_PORT:', process.env.EMAIL_PORT || 'NOT SET');
  console.log('EMAIL_USER:', process.env.EMAIL_USER || 'NOT SET');
  console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? 'SET' : 'NOT SET');
  console.log('');
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('❌ Email configuration missing!');
    console.log('Please create a .env file with your email credentials.');
    console.log('See EMAIL_SETUP_GUIDE.md for instructions.');
    return;
  }
  
  try {
    console.log('📤 Sending test email...');
    
    // Test signup email
    const testUser = {
      firstName: 'Test',
      lastName: 'User',
      email: process.env.EMAIL_USER, // Send to yourself
      phone: '+1234567890'
    };
    
    const result = await emailService.sendSignupEmail(testUser);
    
    if (result.success) {
      console.log('✅ Test email sent successfully!');
      console.log('📧 Check your email inbox for the test message.');
    } else {
      console.log('❌ Failed to send test email:', result.error);
    }
    
  } catch (error) {
    console.log('❌ Email test failed:', error.message);
    console.log('');
    console.log('🔧 Troubleshooting:');
    console.log('1. Check your email credentials in .env file');
    console.log('2. For Gmail: Use App Password, not regular password');
    console.log('3. Enable 2-Step Verification on your Google account');
    console.log('4. Check your internet connection');
  }
}

// Run the test
testEmail(); 