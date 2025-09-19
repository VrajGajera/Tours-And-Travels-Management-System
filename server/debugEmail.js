const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '..', '.env') });

console.log('🔍 Email Configuration Debug\n');

// Check if .env file exists
const fs = require('fs');
const envPath = path.join(__dirname, '..', '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file not found!');
  console.log('📝 Creating .env file from example...');
  
  const examplePath = path.join(__dirname, '..', 'env.example');
  if (fs.existsSync(examplePath)) {
    fs.copyFileSync(examplePath, envPath);
    console.log('✅ .env file created from env.example');
    console.log('⚠️  Please edit .env file with your email credentials');
  } else {
    console.log('❌ env.example file not found');
  }
  console.log('\n📋 Next steps:');
  console.log('1. Edit the .env file with your email settings');
  console.log('2. For Gmail: Use App Password (not regular password)');
  console.log('3. Run this script again to test');
  process.exit(1);
}

// Check email configuration
console.log('📧 Email Configuration Check:');
console.log('EMAIL_HOST:', process.env.EMAIL_HOST || 'smtp.gmail.com (default)');
console.log('EMAIL_PORT:', process.env.EMAIL_PORT || '587 (default)');
console.log('EMAIL_USER:', process.env.EMAIL_USER || '❌ NOT SET');
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ SET' : '❌ NOT SET');

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.log('\n❌ Email configuration incomplete!');
  console.log('Please set EMAIL_USER and EMAIL_PASS in your .env file');
  console.log('\n📝 Example for Gmail:');
  console.log('EMAIL_USER=your-email@gmail.com');
  console.log('EMAIL_PASS=your-app-password');
  process.exit(1);
}

console.log('\n✅ Email configuration looks good!');
console.log('🧪 Testing email service...\n');

// Test email service
const emailService = require('./services/emailService');

async function testEmail() {
  try {
    console.log('📧 Sending test email to:', process.env.EMAIL_USER);
    
    const result = await emailService.sendSignupEmail({
      firstName: 'Test',
      lastName: 'User',
      email: process.env.EMAIL_USER,
      phone: '+1234567890'
    });

    if (result.success) {
      console.log('✅ Test email sent successfully!');
      console.log('📧 Message ID:', result.messageId);
      console.log('📬 Check your email inbox (and spam folder)');
    } else {
      console.log('❌ Failed to send test email:', result.error);
    }
  } catch (error) {
    console.log('❌ Email test failed:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('\n💡 Authentication failed. Please check:');
      console.log('1. Your email and password are correct');
      console.log('2. For Gmail, you\'re using an App Password');
      console.log('3. 2-Step Verification is enabled on your Google account');
    } else if (error.code === 'ECONNECTION') {
      console.log('\n💡 Connection failed. Please check:');
      console.log('1. Your internet connection');
      console.log('2. The SMTP host and port settings');
    }
  }
}

testEmail(); 