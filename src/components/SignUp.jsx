import React, { useState } from "react";
import { Link } from "react-router-dom";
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

    const added = await addDoc(dbRef, { Names: names, Email: email });
    if (added) {
      alert("User details stored successfully.");
    } else {
      alert("Could not store user details.");
    }
  };

  const dbRef = collection(db, "Users");

  return (
    <div className="signUpContainer">
      <h1>Sign Up</h1>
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
        onChange={(e) => setPassword(e.target.value)}
        className="inputField"
      />
      <br />
      <br />
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        className="inputField"
      />
      <br />
      <br />
      <br />
      <button onClick={handleSubmit} className="signUpButton">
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
