const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  // Debug email configuration
  console.log('📧 Email Configuration Debug:');
  console.log('Host:', process.env.EMAIL_HOST || 'smtp.gmail.com');
  console.log('Port:', process.env.EMAIL_PORT || 587);
  console.log('User:', process.env.EMAIL_USER || 'NOT SET');
  console.log('Password:', process.env.EMAIL_PASS ? 'SET' : 'NOT SET');
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Email configuration missing: EMAIL_USER and EMAIL_PASS must be set');
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    debug: true, // Enable debug output
    logger: true, // Log to console
    tls: {
      rejectUnauthorized: false // Fix certificate issue
    }
  });
};

// Email templates
const emailTemplates = {
  signup: (userData) => ({
    subject: 'Welcome to Travel Booking - Account Created Successfully!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
        <div style="background-color: #007bff; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0;">🎉 Welcome to Travel Booking!</h1>
        </div>
        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userData.firstName} ${userData.lastName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            Thank you for creating an account with Travel Booking! We're excited to have you on board and help you plan your next adventure.
          </p>
          <div style="background-color: #e9ecef; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #495057; margin-top: 0;">Your Account Details:</h3>
            <p><strong>Name:</strong> ${userData.firstName} ${userData.lastName}</p>
            <p><strong>Email:</strong> ${userData.email}</p>
            <p><strong>Phone:</strong> ${userData.phone || 'Not provided'}</p>
            <p><strong>Account Created:</strong> ${new Date().toLocaleDateString()}</p>
          </div>
          <p style="color: #666; line-height: 1.6;">
            You can now explore our wide range of flights, hotels, packages, and destinations. Start planning your dream vacation today!
          </p>
          <div style="text-align: center; margin-top: 30px;">
            <a href="http://localhost:3000" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Start Exploring</a>
          </div>
          <p style="color: #999; font-size: 12px; margin-top: 30px; text-align: center;">
            If you have any questions, feel free to contact our support team.
          </p>
        </div>
      </div>
    `
  }),

  bookingConfirmation: (bookingData, userData, serviceDetails) => ({
    subject: `Booking Confirmation - ${bookingData.type} Reservation`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
        <div style="background-color: #28a745; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0;">✅ Booking Confirmed!</h1>
        </div>
        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userData.firstName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            Your ${bookingData.type.toLowerCase()} booking has been confirmed successfully. Here are the details:
          </p>
          
          <div style="background-color: #e9ecef; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #495057; margin-top: 0;">Booking Details:</h3>
            <p><strong>Booking ID:</strong> ${bookingData._id}</p>
            <p><strong>Type:</strong> ${bookingData.type}</p>
            <p><strong>Status:</strong> <span style="color: #28a745; font-weight: bold;">${bookingData.status}</span></p>
            <p><strong>Booking Date:</strong> ${new Date(bookingData.createdAt).toLocaleDateString()}</p>
          </div>

          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #495057; margin-top: 0;">Service Details:</h3>
            ${serviceDetails}
          </div>

          ${bookingData.pricing ? `
          <div style="background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #856404; margin-top: 0;">Pricing Information:</h3>
            <p><strong>Total Amount:</strong> $${bookingData.pricing.totalAmount}</p>
            <p><strong>Currency:</strong> ${bookingData.pricing.currency || 'USD'}</p>
          </div>
          ` : ''}

          ${bookingData.specialRequests ? `
          <div style="background-color: #d1ecf1; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #0c5460; margin-top: 0;">Special Requests:</h3>
            <p>${bookingData.specialRequests}</p>
          </div>
          ` : ''}

          <p style="color: #666; line-height: 1.6;">
            We're excited to help make your travel dreams come true! If you have any questions or need to make changes to your booking, please don't hesitate to contact us.
          </p>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="http://localhost:3000/dashboard" style="background-color: #28a745; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">View My Bookings</a>
          </div>
          
          <p style="color: #999; font-size: 12px; margin-top: 30px; text-align: center;">
            Thank you for choosing Travel Booking!
          </p>
        </div>
      </div>
    `
  }),

  bookingCancellation: (bookingData, userData, reason) => ({
    subject: `Booking Cancellation - ${bookingData.type} Reservation`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
        <div style="background-color: #dc3545; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0;">❌ Booking Cancelled</h1>
        </div>
        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${userData.firstName}!</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            Your ${bookingData.type.toLowerCase()} booking has been cancelled as requested.
          </p>
          
          <div style="background-color: #f8d7da; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #721c24; margin-top: 0;">Cancellation Details:</h3>
            <p><strong>Booking ID:</strong> ${bookingData._id}</p>
            <p><strong>Type:</strong> ${bookingData.type}</p>
            <p><strong>Status:</strong> <span style="color: #dc3545; font-weight: bold;">Cancelled</span></p>
            <p><strong>Cancellation Date:</strong> ${new Date().toLocaleDateString()}</p>
            <p><strong>Reason:</strong> ${reason || 'No reason provided'}</p>
          </div>

          <p style="color: #666; line-height: 1.6;">
            We're sorry to see you go! If you change your mind or need to make a new booking, we're here to help.
          </p>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="http://localhost:3000" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Book Again</a>
          </div>
          
          <p style="color: #999; font-size: 12px; margin-top: 30px; text-align: center;">
            Thank you for considering Travel Booking for your travel needs.
          </p>
        </div>
      </div>
    `
  })
};

// Email service functions
const emailService = {
  // Send signup confirmation email
  sendSignupEmail: async (userData) => {
    try {
      const transporter = createTransporter();
      const template = emailTemplates.signup(userData);
      
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: userData.email,
        subject: template.subject,
        html: template.html
      };

      const result = await transporter.sendMail(mailOptions);
      console.log('Signup email sent successfully:', result.messageId);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('Error sending signup email:', error);
      return { success: false, error: error.message };
    }
  },

  // Send booking confirmation email
  sendBookingConfirmation: async (bookingData, userData, serviceDetails) => {
    try {
      const transporter = createTransporter();
      const template = emailTemplates.bookingConfirmation(bookingData, userData, serviceDetails);
      
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: userData.email,
        subject: template.subject,
        html: template.html
      };

      const result = await transporter.sendMail(mailOptions);
      console.log('Booking confirmation email sent successfully:', result.messageId);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('Error sending booking confirmation email:', error);
      return { success: false, error: error.message };
    }
  },

  // Send booking cancellation email
  sendBookingCancellation: async (bookingData, userData, reason) => {
    try {
      const transporter = createTransporter();
      const template = emailTemplates.bookingCancellation(bookingData, userData, reason);
      
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: userData.email,
        subject: template.subject,
        html: template.html
      };

      const result = await transporter.sendMail(mailOptions);
      console.log('Booking cancellation email sent successfully:', result.messageId);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error('Error sending booking cancellation email:', error);
      return { success: false, error: error.message };
    }
  },

  // Generate service details HTML based on booking type
  generateServiceDetails: (bookingData, serviceModel) => {
    if (!serviceModel) return '<p>Service details not available</p>';

    switch (bookingData.type) {
      case 'Flight':
        return `
          <p><strong>Flight Number:</strong> ${serviceModel.flightNumber || 'N/A'}</p>
          <p><strong>From:</strong> ${serviceModel.departureCity || 'N/A'}</p>
          <p><strong>To:</strong> ${serviceModel.arrivalCity || 'N/A'}</p>
          <p><strong>Departure:</strong> ${serviceModel.departureTime ? new Date(serviceModel.departureTime).toLocaleString() : 'N/A'}</p>
          <p><strong>Arrival:</strong> ${serviceModel.arrivalTime ? new Date(serviceModel.arrivalTime).toLocaleString() : 'N/A'}</p>
          <p><strong>Airline:</strong> ${serviceModel.airline || 'N/A'}</p>
        `;
      
      case 'Hotel':
        return `
          <p><strong>Hotel Name:</strong> ${serviceModel.name || 'N/A'}</p>
          <p><strong>Location:</strong> ${serviceModel.location || 'N/A'}</p>
          <p><strong>Check-in:</strong> ${serviceModel.checkInDate ? new Date(serviceModel.checkInDate).toLocaleDateString() : 'N/A'}</p>
          <p><strong>Check-out:</strong> ${serviceModel.checkOutDate ? new Date(serviceModel.checkOutDate).toLocaleDateString() : 'N/A'}</p>
          <p><strong>Room Type:</strong> ${serviceModel.roomType || 'N/A'}</p>
          <p><strong>Rating:</strong> ${serviceModel.rating || 'N/A'} ⭐</p>
        `;
      
      case 'Package':
        return `
          <p><strong>Package Name:</strong> ${serviceModel.name || 'N/A'}</p>
          <p><strong>Destination:</strong> ${serviceModel.destination || 'N/A'}</p>
          <p><strong>Duration:</strong> ${serviceModel.duration || 'N/A'} days</p>
          <p><strong>Description:</strong> ${serviceModel.description || 'N/A'}</p>
          <p><strong>Inclusions:</strong> ${serviceModel.inclusions ? serviceModel.inclusions.join(', ') : 'N/A'}</p>
        `;
      
      case 'Destination':
        return `
          <p><strong>Destination:</strong> ${serviceModel.name || 'N/A'}</p>
          <p><strong>Country:</strong> ${serviceModel.country || 'N/A'}</p>
          <p><strong>Description:</strong> ${serviceModel.description || 'N/A'}</p>
          <p><strong>Best Time to Visit:</strong> ${serviceModel.bestTimeToVisit || 'N/A'}</p>
        `;
      
      case 'Place':
        return `
          <p><strong>Place Name:</strong> ${serviceModel.name || 'N/A'}</p>
          <p><strong>Location:</strong> ${serviceModel.location || 'N/A'}</p>
          <p><strong>Description:</strong> ${serviceModel.description || 'N/A'}</p>
          <p><strong>Category:</strong> ${serviceModel.category || 'N/A'}</p>
        `;
      
      default:
        return '<p>Service details not available</p>';
    }
  }
};

module.exports = emailService; 