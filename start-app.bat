@echo off
echo Starting Travel Booking Application...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd server && npm start"

echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "npm start"

echo.
echo Application is starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Admin Login:
echo Email: john@example.com
echo Password: password123
echo.
echo User Login:
echo Email: jane@example.com
echo Password: password123
echo.
pause 