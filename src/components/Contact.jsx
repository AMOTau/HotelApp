import { useState } from "react";
import "./contact.css";
import logo from "../assets/logo.png"; // Assuming you want to use logo somewhere
import { FaFacebookF, FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa"; // Using react-icons for logos
import NavBar from "./NavBar";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:ogonatau@gmail.com?subject=Message from ${formData.name}&body=${formData.message}`;
    window.location.href = mailtoLink;
  };

  return (
    <>
    <div className="head">
    <h1>Contact Us</h1>
    <p>Need help, have a question, need more information? Just drop us a line. <br/>We are here for you!</p>
  </div>
    <div className="contactContainer">
      
      <div className="contactDetails">
        <h2>How to find us?</h2>
        <h3>Location:</h3>
        <p>07 Aubrey Matlala Road, Block L<br/>Soshanguve<br/>0152</p>
        <h3>Contact:</h3>
        <p>(+27) 79 280 3423<br/>ogonatau@gmail.com</p>
        <h3>Social:</h3>
        <div className="social-links">
          <a href="https://www.facebook.com/your-profile" target="_blank" rel="noopener noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com/your-profile" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </a>
          <a href="https://www.instagram.com/your-profile" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="https://wa.me/your-phone-number" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
        </div>
      </div>

      <div className="contactForm">
        <h3>Fill up the form to leave a message or question.</h3>
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <label>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send</button>
        </form>
      </div>

      <div className="mapContainer">
        <iframe
          title="Location Map"
          src="https://maps.google.com/maps?width=520&height=400&hl=en&q=07%20AUBREY%20MATLALA%20ROAD%20BLOCK%20L+(The%20Bliss%20Hotel)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
          allowFullScreen
        ></iframe>
      </div>
    </div>
    </>
  );
}
