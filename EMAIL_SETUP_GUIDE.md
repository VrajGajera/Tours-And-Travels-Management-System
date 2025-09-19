# Email Setup Guide for Travel Booking App

## Why Emails Are Not Being Sent

The email notifications are not working because:

1. **No .env file** - Email credentials are not configured
2. **Frontend vs Backend** - Bookings are stored in frontend localStorage, not backend database
3. **Missing email service** - Email service needs proper configuration

## Quick Fix: Enable Email Notifications

### Step 1: Create .env file

Create a `.env` file in the `trip` folder with your email credentials:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/travel_booking

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Port
PORT=5000

# Email Configuration (for nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend Email Configuration
REACT_APP_EMAIL_ENABLED=true
```

### Step 2: Get Gmail App Password

1. Go to your Google Account settings
2. Enable 2-Step Verification if not already enabled
3. Go to Security → App Passwords
4. Generate a new app password for "Mail"
5. Use this password in EMAIL_PASS (not your regular Gmail password)

### Step 3: Test Email Configuration

Run the email test script:

```bash
cd trip
node server/test-email.js
```

## Alternative: Use Test Email Service

If you don't want to use your real email, you can use a test service:

### Option 1: Ethereal Email (Test Service)
```env
EMAIL_HOST=smtp.ethereal.email
EMAIL_PORT=587
EMAIL_USER=your-ethereal-email
EMAIL_PASS=your-ethereal-password
```

### Option 2: Mailtrap (Test Service)
```env
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your-mailtrap-user
EMAIL_PASS=your-mailtrap-password
```

## Current Email Flow

### Frontend Bookings (Current)
- Bookings stored in localStorage
- Email notification attempted via frontend service
- Falls back to console log if email service not available

### Backend Bookings (Future)
- Bookings stored in MongoDB
- Email sent via backend email service
- Full email templates and notifications

## Troubleshooting

### Check if .env file exists:
```bash
ls -la trip/.env
```

### Check email configuration:
```bash
cd trip
node -e "console.log('EMAIL_USER:', process.env.EMAIL_USER)"
```

### Test email service:
```bash
cd trip
node server/test-email.js
```

## Email Templates Available

1. **Signup Confirmation** - Sent when user creates account
2. **Booking Confirmation** - Sent when booking is made
3. **Booking Cancellation** - Sent when booking is cancelled

## Next Steps

1. Create `.env` file with your email credentials
2. Restart the server after adding .env file
3. Test with a new booking
4. Check your email for confirmation

## Support

If you're still having issues:
1. Check the server console for error messages
2. Verify your email credentials are correct
3. Make sure 2-Step Verification is enabled for Gmail
4. Try using a different email provider (Outlook, Yahoo) 