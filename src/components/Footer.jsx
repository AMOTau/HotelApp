import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footerContainer">
      <div className="footerContent">
        <div className="footerSection">
          <h3>Follow Us</h3>
          <p><a href="#">Facebook</a></p>
          <p><a href="#">LinkedIn</a></p>
        </div>
        <div className="footerSection">
          <h3>Quick Links</h3>
          <p><a href="/">Home</a></p>
          <p><Link to="/about">About Us</Link></p>
          <p><a href="#">Suites</a></p>
          <p><a href="#">Contact</a></p>
        </div>
        <div className="footerSection">
          <h3>Legal</h3>
          <p><a href="#">Privacy Policy</a></p>
          <p><a href="#">Terms & Conditions</a></p>
        </div>
      </div>
      <div className="footerBottom">
        <p>© 2024 Bliss Hotel. All rights reserved.</p>
      </div>
    </footer>
  );
}
