// ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const auth = {
  isAuthenticated: false,
  login(callback) {
    auth.isAuthenticated = true;
    setTimeout(callback, 100);
  },
  logout(callback) {
    auth.isAuthenticated = false;
    setTimeout(callback, 100);
  }
};

const ProtectedRoute = ({ children }) => {
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;