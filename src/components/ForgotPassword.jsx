import { useState } from "react";
import "./forgotPassword.css";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/firebase";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");

    const handleReset = async (e) => {
        e.preventDefault();
        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert("Check your email.");
            })
            .catch((err) => {
                alert(err.code);
            });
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
                    onChange={(e) => setEmail(e.target.value)}
                /><br/><br/>
                <button type="submit">Reset</button>
            </form>
        </div>
    );
}
