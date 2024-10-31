import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { doSignInWithEmailAndPassword } from "../firebase/auth";
import { useAuth } from "../context/authContext";
import "./signIn.css";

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
    console.log("Submit triggered"); // Log for debugging

    if (isSigningIn) return;

    setIsSigningIn(true);
    
    try {
        await doSignInWithEmailAndPassword(email, password);

        // Check the room state before navigating
        console.log("Room state:", room);
        if (room && Object.keys(room).length > 0) {
            console.log("Room found, navigating to bookingDetails...");
            navigate("/bookingDetails", { state: { room } });
        } else {
            console.log("No room selected, navigating to suites...");
            navigate("/suites");
        }
    } catch (error) {
        console.error("Sign-in error:", error);
        setErrorMessage(getFriendlyErrorMessage(error.code));
    } finally {
        setIsSigningIn(false);
    }
};

  
  const getFriendlyErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/invalid-email':
        return 'The email address is not valid.';
      case 'auth/user-disabled':
        return 'This user has been disabled.';
      case 'auth/user-not-found':
        return 'No user found with this email.';
      case 'auth/wrong-password':
        return 'Incorrect password. Please try again.';
      case 'auth/invalid-credential':
        return 'The credentials provided are invalid. Please check your email and password.';
      default:
        return 'An unexpected error occurred. Please try again later.';
    }
  };

  return (
    <div className="signInContainer">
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
      <button onClick={handleSubmit} className="signUpButton" disabled={isSigningIn}>
        {isSigningIn ? (
          <>
            <span className="loadingIndicator" /> Signing In...
          </>
        ) : (
          "Sign-In"
        )}
      </button>
      <br />
      {isSigningIn && <p className="loading">Loading...</p>}
      <br />
      {errorMessage && <p className="error">{errorMessage}</p>}
      <p>
        Don't have an account? <Link to="/signUp" state={{ room }}>Sign up</Link>
      </p>
    </div>
  );
}
