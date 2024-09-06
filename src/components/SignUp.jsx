import "./signUp.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function SignUp(){

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
  }

    return(
        <div className="signUpContainer">
            <h1>Sign Up</h1>
            <input type="text" placeholder="First Name(s)"/><br/><br/>
            <input type="text" placeholder="Surname"/><br/><br/>
            <input type="text" placeholder="Username(email)"/><br/><br/>
            <input type="password" placeholder="Password"/><br/><br/>
            <input type="password" placeholder="Confirm Password"/><br/><br/><br/>
            <button>Sign-Up</button><br/>
            <p>Already have an account? <Link to="/signIn">Sign in</Link></p>
        </div>
    )
}