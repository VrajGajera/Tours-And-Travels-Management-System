import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles = ['user', 'admin'] }) => {
  // Get user from localStorage or context
  const user = JSON.parse(localStorage.getItem('user')) || null;
  const token = localStorage.getItem('token');

  // Debug: Log authentication check
  console.log('ProtectedRoute - User:', user);
  console.log('ProtectedRoute - Token:', token);
  console.log('ProtectedRoute - Allowed roles:', allowedRoles);

  // Check if user is authenticated
  if (!token || !user) {
    console.log('ProtectedRoute - Redirecting to login (no token or user)');
    return <Navigate to="/login" replace />;
  }

  // Check if user has required role
  const userRole = user.isAdmin ? 'admin' : 'user';
  console.log('ProtectedRoute - User role:', userRole);
  
  if (!allowedRoles.includes(userRole)) {
    console.log('ProtectedRoute - Redirecting to home (insufficient permissions)');
    return <Navigate to="/" replace />;
  }

  console.log('ProtectedRoute - Access granted');
  return children;
};

export default ProtectedRoute; 