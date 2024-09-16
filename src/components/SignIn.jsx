import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { doSignInWithEmailAndPassword } from "../firebase/auth";
import { useAuth } from "../context/authContext";
import "./signIn.css";
import logo from "../assets/logo.png";

export default function SignIn() {
  const { userLoggedIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { room } = location.state || {};

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address.";
    }
    return null;
  };

  const validatePassword = (password) => {
    if (password.length < 8) {
      return "Password should be at least 8 characters long.";
    }
    return null;
  };

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    const error = validateEmail(newEmail);
    setEmailError(error);
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    const error = validatePassword(newPassword);
    setPasswordError(error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isSigningIn) {
      setIsSigningIn(true);
      try {
        console.log("Attempting to sign in...");
        await doSignInWithEmailAndPassword(email, password);
        
        // Check if a room was passed via location.state
        if (room) {
          console.log("Sign-in successful, navigating to bookingDetails...");
          navigate("/bookingDetails", { state: { room } });  // Go straight to bookingDetails
        } else {
          console.log("Sign-in successful, navigating to suites...");
          navigate("/suites");  // Go to suites if no room was selected before
        }
      } catch (error) {
        console.error("Sign-in error:", error);
        setErrorMessage(error.message);
      } finally {
        setIsSigningIn(false);
      }
    }
  };
  

  return (
    <div className="signInContainer">
      <img src={logo} className="logo" alt="Logo" />
      <h1>Sign In</h1>
      <input
        type="text"
        placeholder="Username (email)"
        value={email}
        onChange={handleEmailChange}
        className="inputField"
      />
      {emailError && <p className="error">{emailError}</p>}
      <br />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={handlePasswordChange}
        className="inputField"
      />
      {passwordError && <p className="error">{passwordError}</p>}
      <br />
      <br />
      <br />
      <Link to="/reset">Forgot Password</Link>
      <br />
      <br />
      <button onClick={handleSubmit} className="signUpButton">Sign-In</button>
      <br />
      {errorMessage && <p className="error">{errorMessage}</p>}
      <p>
        Don't have an account? <Link to="/signUp">Sign up</Link>
      </p>
    </div>
  );
}
