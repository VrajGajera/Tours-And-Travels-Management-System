const dotenv = require('dotenv');
const emailService = require('./services/emailService');

// Load environment variables
dotenv.config();

async function testEmailService() {
  console.log('Testing Email Service...\n');

  // Check if email configuration is set
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('❌ Email configuration missing!');
    console.log('Please set EMAIL_USER and EMAIL_PASS in your .env file');
    console.log('For Gmail, use App Password (not your regular password)');
    return;
  }

  console.log('✅ Email configuration found');
  console.log(`Host: ${process.env.EMAIL_HOST || 'smtp.gmail.com'}`);
  console.log(`Port: ${process.env.EMAIL_PORT || 587}`);
  console.log(`User: ${process.env.EMAIL_USER}\n`);

  try {
    // Test signup email
    console.log('📧 Testing signup email...');
    const signupResult = await emailService.sendSignupEmail({
      firstName: 'Test',
      lastName: 'User',
      email: process.env.EMAIL_USER, // Send to yourself for testing
      phone: '+1234567890'
    });

    if (signupResult.success) {
      console.log('✅ Signup email sent successfully!');
      console.log(`Message ID: ${signupResult.messageId}`);
    } else {
      console.log('❌ Failed to send signup email:', signupResult.error);
    }

    console.log('\n📧 Testing booking confirmation email...');
    
    // Test booking confirmation email
    const bookingData = {
      _id: 'test-booking-id',
      type: 'Flight',
      status: 'Confirmed',
      createdAt: new Date(),
      pricing: {
        totalAmount: 299.99,
        currency: 'USD'
      },
      specialRequests: 'Window seat preferred'
    };

    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: process.env.EMAIL_USER
    };

    const serviceDetails = `
      <p><strong>Flight Number:</strong> AA123</p>
      <p><strong>From:</strong> New York</p>
      <p><strong>To:</strong> Los Angeles</p>
      <p><strong>Departure:</strong> ${new Date().toLocaleString()}</p>
      <p><strong>Arrival:</strong> ${new Date(Date.now() + 6 * 60 * 60 * 1000).toLocaleString()}</p>
      <p><strong>Airline:</strong> American Airlines</p>
    `;

    const bookingResult = await emailService.sendBookingConfirmation(
      bookingData, 
      userData, 
      serviceDetails
    );

    if (bookingResult.success) {
      console.log('✅ Booking confirmation email sent successfully!');
      console.log(`Message ID: ${bookingResult.messageId}`);
    } else {
      console.log('❌ Failed to send booking confirmation email:', bookingResult.error);
    }

    console.log('\n📧 Testing booking cancellation email...');
    
    // Test booking cancellation email
    const cancellationResult = await emailService.sendBookingCancellation(
      bookingData,
      userData,
      'Changed travel plans'
    );

    if (cancellationResult.success) {
      console.log('✅ Booking cancellation email sent successfully!');
      console.log(`Message ID: ${cancellationResult.messageId}`);
    } else {
      console.log('❌ Failed to send booking cancellation email:', cancellationResult.error);
    }

    console.log('\n🎉 Email service test completed!');
    console.log('Check your email inbox for the test messages.');

  } catch (error) {
    console.error('❌ Email service test failed:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('\n💡 Authentication failed. Please check:');
      console.log('1. Your email and password are correct');
      console.log('2. For Gmail, you\'re using an App Password (not your regular password)');
      console.log('3. 2-Step Verification is enabled on your Google account');
    } else if (error.code === 'ECONNECTION') {
      console.log('\n💡 Connection failed. Please check:');
      console.log('1. Your internet connection');
      console.log('2. The SMTP host and port settings');
    }
  }
}

// Run the test
testEmailService(); 