import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { doCreateUserWithEmailAndPassword } from "../firebase/auth";
import "./signUp.css";
import { db } from "../firebase/firebase";
import { addDoc, collection } from "firebase/firestore";

export default function SignUp() {
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) {
      return "Password must be at least 8 characters long.";
    }
    if (!hasUpperCase) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!hasLowerCase) {
      return "Password must contain at least one lowercase letter.";
    }
    if (!hasNumber) {
      return "Password must contain at least one number.";
    }
    if (!hasSpecialChar) {
      return "Password must contain at least one special character.";
    }
    return null;
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    const error = validatePassword(newPassword);
    setPasswordError(error);
  };

  const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setConfirmPassword(newConfirmPassword);
    if (newConfirmPassword !== password) {
      setConfirmPasswordError("Passwords do not match.");
    } else {
      setConfirmPasswordError("");
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    setErrorMessage("");
    setIsLoading(true); 
  
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      setIsLoading(false); 
      return;
    }
  
    const passwordError = validatePassword(password);
    if (passwordError) {
      setErrorMessage(passwordError);
      setIsLoading(false); 
      return;
    }
  
    if (!isRegistering) {
      setIsRegistering(true);
      try {
        await doCreateUserWithEmailAndPassword(email, password, names);
  
        const dbRef = collection(db, "Users");
        const added = await addDoc(dbRef, { Names: names, Email: email });
  
        if (added) {
          navigate("/signIn");
        } else {
          alert("Could not store user details.");
        }
      } catch (error) {
        switch (error.code) {
          case "auth/email-already-in-use":
            setErrorMessage("This email is already in use. Please use a different email.");
            break;
          case "auth/invalid-email":
            setErrorMessage("Please enter a valid email address.");
            break;
          case "auth/weak-password":
            setErrorMessage("Password should be at least 6 characters long.");
            break;
          default:
            setErrorMessage("An error occurred. Please try again.");
            break;
        }
      } finally {
        setIsRegistering(false);
        setIsLoading(false); 
      }
    }
  };
  

  return (
    <div className="signUpContainer">
      <h1>Sign Up</h1>
      {isLoading && <div className="loadingSpinner"></div>} 
      <input
        type="text"
        placeholder="Names"
        value={names}
        onChange={(e) => setNames(e.target.value)}
        className="inputField"
      />
      <br />
      <br />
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
        onChange={handlePasswordChange}
        className="inputField"
      />
      {passwordError && <p className="error">{passwordError}</p>}
      <br />
      <br />
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={handleConfirmPasswordChange}
        className="inputField"
      />
      {confirmPasswordError && <p className="error">{confirmPasswordError}</p>}
      <br />
      <br />
      <br />
      <button onClick={handleSubmit} className="signUpButton" disabled={isLoading}>
        Sign-Up
      </button>
      <br />
      {errorMessage && <p className="error">{errorMessage}</p>}
      <p>
        Already have an account? <Link to="/signIn">Sign in</Link>
      </p>
    </div>
  );
  
}
