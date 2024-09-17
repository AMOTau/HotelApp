import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footerContainer">
      <div className="footerContent"></div>
      <div className="footerBottom">
        <div>
          <h3>Follow Us</h3>
          <p>
            <a href="#">Facebook</a>
          </p>
          <p>
            <a href="#">LinkedIn</a>
          </p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <p>
            <a href="/">Home</a>
          </p>
          <p>
            <Link to="/about">About Us</Link>
          </p>
          <p>
            <a href="/suites">Suites</a>
          </p>
          <p>
            <a href="/contact">Contact</a>
          </p>
          <p>
            <a href="/reviewsList">Reviews</a>
          </p>
        </div>
        <div>
          <h3>Legal</h3>
          <p>
            <a href="/policy">Privacy Policy</a>
          </p>
          <p>
            <a href="/termsAndConditions">Terms & Conditions</a>
          </p>
        </div>
        <p>© 2024 Bliss Hotel. All rights reserved.</p>
      </div>
    </footer>
  );
}
