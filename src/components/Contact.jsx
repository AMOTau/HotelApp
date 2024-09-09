import { useState } from "react";
import "./contact.css";
import logo from "../assets/logo.png";

export default function Contact() {
  return (
    <div className="contactContainer">
      <img src={logo} className="logo" />

      <div className="contactDetails">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you! Reach out to us using the following details:</p>
        <ul>
          <li><strong>Address:</strong> 07 Aubrey Matlala Road, Block L</li><br/>
          <li><strong>Phone:</strong> +27 12 345 6789</li><br/>
          <li><strong>Email:</strong> info@theblisshotel.com</li><br/>
        </ul>
      </div>
      <div className="mapContainer">
        <iframe
          width="520"
          height="400"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src="https://maps.google.com/maps?width=520&height=400&hl=en&q=07%20AUBREY%20MATLALA%20ROAD%20BLOCK%20L+(The%20Bliss%20Hotel)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
        ></iframe>
      </div>
    </div>
  );
}
