import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const isAuthenticated = JSON.parse(localStorage.getItem('isAuthenticated'));

  return isAuthenticated && currentUser ? children : <Navigate to="/forms" />;
};

export default ProtectedRoute;
