@echo off
echo ========================================
echo    Travel Booking - Email Setup
echo ========================================
echo.

echo Step 1: Creating .env file...
if not exist .env (
    copy env.example .env
    echo ✅ .env file created from env.example
) else (
    echo ✅ .env file already exists
)

echo.
echo Step 2: Email Configuration Required
echo.
echo Please edit the .env file and add your email settings:
echo.
echo For Gmail (Recommended):
echo EMAIL_USER=your-email@gmail.com
echo EMAIL_PASS=your-app-password
echo.
echo For Gmail, you need to:
echo 1. Enable 2-Step Verification on your Google account
echo 2. Generate an App Password:
echo    - Go to Google Account Settings
echo    - Security → 2-Step Verification → App Passwords
echo    - Generate a new app password for "Mail"
echo    - Use this password in EMAIL_PASS (not your regular password)
echo.
echo Step 3: Test Email Configuration
echo After editing .env file, run: npm run debug:email
echo.
pause 