import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import validateForm from "../utils/validation";
import { encrypt } from 'n-krypta';
import './forms.css';
import { IoCheckmarkDoneOutline } from "react-icons/io5";

export default function Registration() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [redirect, setRedirect] = useState(null);

  const handleUsernameChange = (e) => {
    const newUsername = e.target.value;
    setUsername(newUsername);
    const validationErrors = { ...errors };
    if (newUsername.length < 4) {
      validationErrors.username = "Username must be at least 4 characters long.";
    } else {
      validationErrors.username = "";
    }
    setErrors(validationErrors);
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    const validationErrors = { ...errors };
  
    if (newPassword.length < 8) {
      validationErrors.password = "Password must be at least 8 characters long.";
    } 
    else if (!/[!@#$%^&*(),.?":{}|<>]/.test(newPassword)) {
      validationErrors.password = "Password must contain at least one special character.";
    } 
    else if (!/[A-Z]/.test(newPassword)) {
      validationErrors.password = "Password must contain at least one uppercase letter.";
    } 
    else if (!/[a-z]/.test(newPassword)) {
      validationErrors.password = "Password must contain at least one lowercase letter.";
    } 
    else if (!/[0-9]/.test(newPassword)) {
      validationErrors.password = "Password must contain at least one number.";
    } 
    else {
      validationErrors.password = "";
    }
  
    setErrors(validationErrors);
  };
  

  const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setConfirmPassword(newConfirmPassword);
    const validationErrors = { ...errors };
    if (newConfirmPassword !== password) {
      validationErrors.confirmPassword = "Passwords do not match.";
    } else {
      validationErrors.confirmPassword = "";
    }
    setErrors(validationErrors);
  };

  const handleRegister = () => {
    const { valid, errors } = validateForm(username, password, confirmPassword);
  
    if (valid) {
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
  
      const userExists = storedUsers.some((user) => user.username === username);
  
      if (userExists) {
        alert("Username already exists");
      } else {
        const secretKey = import.meta.env.VITE_SECRET_KEY;
  
        const encryptedPassword = encrypt(password, secretKey);
  
        const newUser = { username, password: encryptedPassword };
  
        storedUsers.push(newUser);
  
        localStorage.setItem("users", JSON.stringify(storedUsers));
  
        setMessage("");
        setUsername("");
        setPassword("");
        setConfirmPassword("");
        setErrors({
          username: "",
          password: "",
          confirmPassword: "",
        });
  
       setMessage("Successfully registered. You can now login.")
      }
    } else {
      setErrors(errors);
      alert("Registration unsuccessful. Please try again.");
    }
  };
  
  return (
    <div className="register">
      {redirect && <Navigate to={redirect} />}
  
      <div className="registrationContainer">
       
        <div className="input-group">
          
          <div>
            <input
              type="text"
              name="username"
              className="input-field"
              placeholder="Username"
              value={username}
              onChange={handleUsernameChange}
            />
            <br />
            {errors.username && (
              <span style={{ color: "red" }} className="errors">{errors.username}</span>
            )}
          </div>
          <br />
          <div>
            <input
              type="password"
              name="password"
              className="input-field"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
            />
            <br />
            {errors.password && (
              <span style={{ color: "red" }} className="errors">{errors.password}</span>
            )}
          </div>
          <br />
          <div>
            <input
              type="password"
              name="confirmPassword"
              className="input-field"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
            />
            <br />
            {errors.confirmPassword && (
              <span style={{ color: "red" }} className="errors">{errors.confirmPassword}</span>
            )}
          </div>
          <br />
          <button onClick={handleRegister} className="submit-btn">Register</button>
          <br />
          {message && <p style={{ color: "green" }} className="errors"><IoCheckmarkDoneOutline />{message}</p>}
          
        </div>
      </div>
    </div>
  );
}
