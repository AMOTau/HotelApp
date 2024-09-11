import { Navigate } from "react-router-dom";
import './landingPage.css';
import { useState } from "react";
import { IoArrowRedoSharp } from "react-icons/io5";

export default function LandingPage() {
    const [navigate, setNavigate] = useState(false);

    if (navigate) {
        return <Navigate to="/forms" />;
    }

    return (
        <div className="landing-page">
            <h1>Shopping Time</h1>
            <p>
                Hello and welcome to Shopping App! We’re thrilled to have you here. <br/>  
                Let us help you to personalize your shopping journey.
            </p>
            <button onClick={() => setNavigate(true)}>Get Started <IoArrowRedoSharp /> </button>
        </div>
    );
}
