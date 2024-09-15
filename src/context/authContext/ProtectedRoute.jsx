import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from ".";

function ProtectedRoute({ children }) {
  const { userLoggedIn, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return userLoggedIn ? children : <Navigate to="/signIn" />;
}

export default ProtectedRoute;
