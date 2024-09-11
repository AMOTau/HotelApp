import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { decrypt } from "n-krypta";
import './forms.css';
import Registration from "./Registration";
import { useAuth } from '../utils/AuthContext';
import { TiShoppingCart } from "react-icons/ti";
import { IoHome } from "react-icons/io5";
import { IoMdArrowBack } from "react-icons/io";
import { Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [goToList, setGoToList] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const { login } = useAuth();

  const handleLogin = () => {
    
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
    const secretKey = import.meta.env.VITE_SECRET_KEY;

    const user = storedUsers.find(user => user.username === username);

    if (user) {
      const decryptedPassword = decrypt(user.password, secretKey);

      if (password === decryptedPassword) {
        login(username);
        localStorage.setItem('currentUser', username);
        localStorage.setItem('isAuthenticated', 'true');
        setGoToList(true);
      } else {
        setMessage('Invalid password');
      }
    } else {
      setMessage('Invalid username');
    }
  };

  if (goToList) {
    return <Navigate to="/addItems" />;
  }

  return (
    <div className="big_container">
      <Link to="/">
      <IoMdArrowBack className="back_arrow"/>
      </Link>
      <div className="formContainer">
        <div className="button-box">
          <button 
            className={`toggle-btn ${showLogin ? 'active' : ''}`} 
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>
          <button 
            className={`toggle-btn ${!showLogin ? 'active' : ''}`} 
            onClick={() => setShowLogin(false)}
          >
            Register
          </button>
        </div>
        <TiShoppingCart className="chef_icon"/>
        {showLogin ? (
          
          <div className="input-group">
            
            <input
              type="text"
              name="username"
              className="input-field"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              name="password"
              className="input-field"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleLogin} className="submit-btn">Login</button>
            {message && <p style={{ color: 'red' }} className="errors">{message}</p>}
          </div>
        ) : (
          <div className="input-group">
            <Registration/>
          </div>
        )}
      </div>
    </div>
  );
}
