#!/bin/bash

echo "Starting Travel Booking Application..."
echo

echo "Starting Backend Server..."
cd server && npm start &
BACKEND_PID=$!

echo "Waiting 5 seconds for backend to start..."
sleep 5

echo "Starting Frontend Server..."
cd .. && npm start &
FRONTEND_PID=$!

echo
echo "Application is starting..."
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo
echo "Admin Login:"
echo "Email: john@example.com"
echo "Password: password123"
echo
echo "User Login:"
echo "Email: jane@example.com"
echo "Password: password123"
echo

# Wait for user to press Ctrl+C
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait 