import { useState } from "react";
import "./forgotPassword.css";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();
        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert("Check your email.");
                navigate("/signIn")
            })
            .catch((err) => {
                alert(err.code);
            });
    };

    return (
        <div className="forgotContainer">
            <img src={logo} className="logo" />
            <h1>Forgot Password</h1>
            <form onSubmit={handleReset}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                /><br/><br/>
                <button type="submit">Reset</button>
            </form>
        </div>
    );
}
