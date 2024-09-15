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
  const navigate = useNavigate();
  const location = useLocation();
  const { room } = location.state || {};

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isSigningIn) {
      setIsSigningIn(true);
      try {
        console.log("Attempting to sign in...");
        await doSignInWithEmailAndPassword(email, password);
        console.log("Sign-in successful, navigating to bookingDetails...");
        navigate("/bookingDetails", { state: { room } });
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
        onChange={(e) => setEmail(e.target.value)}
        className="inputField"
      />
      <br />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="inputField"
      />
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
