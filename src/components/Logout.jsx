import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { TbLogout } from "react-icons/tb";
import { IoMdRefresh } from "react-icons/io";
import './forms.css';
import { useAuth } from '../utils/AuthContext';

export default function Logout() {
  const { logout } = useAuth();
  const [loggedOut, setLoggedOut] = useState(false);
  const [goBack, setGoBack] = useState(false);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("authToken");
    setLoggedOut(true);
  };

  if (loggedOut) {
    return <Navigate to="/forms" />;
  }

  if (goBack) {
    return <Navigate to="/viewItems" />;
  }

  return (
    <div className="logoutContainer">
      <h1 style={{color: "black"}}>Are you sure you want to logout?</h1>
      <button onClick={handleLogout} className="logout-button">
        <TbLogout /> Logout
      </button>
      <button onClick={() => setGoBack(true)} className="go-back-button">
      <IoMdRefresh /> Go Back
      </button>
    </div>
  );
}
