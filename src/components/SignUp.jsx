import React, { useState } from "react";
import { Link } from "react-router-dom";
import { doCreateUserWithEmailAndPassword } from "../firebase/auth";
import "./signUp.css";

export default function SignUp() {
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isRegistering) {
      setIsRegistering(true);
      try {
        await doCreateUserWithEmailAndPassword(email, password, names);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsRegistering(false);
      }
    }
  };

  return (
    <div className="signUpContainer">
      <h1>Sign Up</h1>
      <input
        type="text"
        placeholder="Names"
        value={names}
        onChange={(e) => setNames(e.target.value)}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Username(email)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br />
      <input
        type="password"
        placeholder="Confirm Password"
      />
      <br />
      <br />
      <br />
      <button onClick={handleSubmit}>Sign-Up</button>
      <br />
      {errorMessage && <p className="error">{errorMessage}</p>}
      <p>
        Already have an account? <Link to="/signIn">Sign in</Link>
      </p>
    </div>
  );
}
