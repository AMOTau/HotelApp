import { useState } from "react";
import "./forgotPassword.css";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();
        if (!validateEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert("Check your email.");
                navigate("/signIn");
            })
            .catch((err) => {
                setError(err.message);
            });
    };

    const handleCancel = () => {
        navigate("/signIn");
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        if (validateEmail(value)) {
            setError("");
        } else {
            setError("Please enter a valid email address.");
        }
    };

    return (
        <div className="forgotContainer">
            <h1>Forgot Password</h1>
            <form onSubmit={handleReset}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={handleEmailChange}
                /><br/><br/>
                {error && <p className="error">{error}</p>}
                <button type="submit">Reset</button>
                <button type="button" onClick={handleCancel} style={{ marginLeft: "10px" }}>Cancel</button>
            </form>
        </div>
    );
}
