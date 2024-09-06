import { useState } from "react";
import "./signIn.css";
import { Link } from "react-router-dom";
import { doSignInWithEmailAndPassword } from "../firebase/auth";
import { useAuth } from "../context/authContext";

export default function SignIn() {
  const { userLoggedIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!isSigningIn){
        setIsSigningIn(true);
        await doSignInWithEmailAndPassword(email, password)
    }
  }

  return (
    <div className="signInContainer">
      <h1>Sign In</h1>
      <input type="text" placeholder="Username(email)" />
      <br />
      <br />
      <input type="password" placeholder="Password" />
      <br />
      <br />
      <br />
      <button onClick={handleSubmit}>Sign-In</button>
      <br />
      <p>
        Already have an account? <Link to="/signUp">Sign up</Link>
      </p>
    </div>
  );
}
