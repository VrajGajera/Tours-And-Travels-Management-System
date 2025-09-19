const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '..', '.env') });

console.log('🧪 Simple Email Test\n');

// Check if email configuration exists
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.log('❌ Email configuration not found!');
  console.log('📝 Please set up your email configuration first:');
  console.log('1. Run: setup-email.bat (Windows) or copy env.example .env');
  console.log('2. Edit .env file with your email credentials');
  console.log('3. For Gmail: Use App Password (not regular password)');
  console.log('\n📋 Example .env content:');
  console.log('EMAIL_USER=your-email@gmail.com');
  console.log('EMAIL_PASS=your-app-password');
  console.log('EMAIL_HOST=smtp.gmail.com');
  console.log('EMAIL_PORT=587');
  process.exit(1);
}

console.log('✅ Email configuration found!');
console.log('📧 Testing email functionality...\n');

// Simulate email sending without actually sending
console.log('📨 Simulating email sending process...');
console.log('📧 From:', process.env.EMAIL_USER);
console.log('📧 To:', process.env.EMAIL_USER);
console.log('📧 Subject: Test Email from Travel Booking');
console.log('📧 Content: Welcome to Travel Booking!');

// Test the email service
const emailService = require('./services/emailService');

async function testEmailService() {
  try {
    console.log('\n🚀 Attempting to send real email...');
    
    const result = await emailService.sendSignupEmail({
      firstName: 'Test',
      lastName: 'User',
      email: process.env.EMAIL_USER,
      phone: '+1234567890'
    });

    if (result.success) {
      console.log('✅ Email sent successfully!');
      console.log('📧 Message ID:', result.messageId);
      console.log('📬 Check your email inbox (and spam folder)');
    } else {
      console.log('❌ Email sending failed:', result.error);
    }
  } catch (error) {
    console.log('❌ Email test failed:', error.message);
    
    // Provide specific help based on error
    if (error.code === 'EAUTH') {
      console.log('\n💡 Authentication Error - Please check:');
      console.log('1. Email address is correct');
      console.log('2. Password is correct');
      console.log('3. For Gmail: Use App Password (not regular password)');
      console.log('4. 2-Step Verification is enabled on Google account');
    } else if (error.code === 'ECONNECTION') {
      console.log('\n💡 Connection Error - Please check:');
      console.log('1. Internet connection is working');
      console.log('2. SMTP settings are correct');
      console.log('3. Firewall is not blocking the connection');
    } else {
      console.log('\n💡 General Error - Please check:');
      console.log('1. Email configuration in .env file');
      console.log('2. Email service is working');
      console.log('3. Try with a different email provider');
    }
  }
}

testEmailService(); 