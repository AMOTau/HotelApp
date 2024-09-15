import { useState } from "react";
import "./contact.css";
import logo from "../assets/logo.png";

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
    <div className="contactContainer">
      <img src={logo} className="logo" />

      <div className="contactDetails">
        <h2>Contact Us</h2>
        <p>
          We'd love to hear from you! Reach out to us using the following
          details:
        </p>
        <ul>
          <li>
            <strong>Address:</strong> 07 Aubrey Matlala Road, Block L
          </li>
          <br />
          <li>
            <strong>Phone:</strong> +27 79 280 3423
          </li>
          <br />
          <li>
            <strong>Email:</strong> ogonatau@gmail.com
          </li>
          <br />
        </ul>
        <div className="contactForm">
          <h3>Send Us A Message</h3>
          <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            <br />
            <br />
            <label>Message:</label>
            <input
              type="text"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />
            <br />
            <br />
            <button type="submit">Send</button>
          </form>
        </div>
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
