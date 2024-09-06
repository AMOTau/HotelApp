import React from "react";
import { IoStarSharp } from "react-icons/io5";
import landingPic from "../assets/landing.jpg";
import logo from "../assets/logo.png";
import "./landingPage.css";
import Suites from "./Suites";
import Footer from "./Footer";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="landingPageContainer">
      <img src={landingPic} className="image" />
      <img src={logo} className="logo" />
      <div className="nav">
        <div>
        <Link to="/suites"><p className="nav-p">Suites</p></Link>
        </div>
        <div>
        <Link to="/about"><p className="nav-p">About Us</p></Link>
        </div>
        <div>
         <Link to="/contact"><p className="nav-p">Contact</p></Link>
        </div>
        <div>
        <Link to="/services"><p className="nav-p">Services</p></Link>
        </div>
      </div>
      <h1>The Bliss Hotel</h1>
      <p className="slogan">Where Comfort Meets Elegance</p>
      <div className="stars">
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
      </div>
      <div></div>
      <div className="box">
        <div className="innerBox">
          <label>Check in:</label>
          <input type="date" />
        </div>
        <div className="innerBox">
          <label>Check out:</label>
          <input type="date" />
        </div>
        <div className="innerBox">
          <label>Visitors:</label>
          <input type="number" />
        </div>
      
      <div className="innerBox">
        <label>Suites:</label>
        <select name="suites">
          <option value="" hidden>
            --Select--
          </option>
          <option value="Superior suite">Superior suite</option>
          <option value="Single suite">Single suite</option>
          <option value="Double suite">Double suite</option>
          <option value="Deluxe Family suite">Deluxe Family suite</option>
        </select>
      </div>
      
      </div>
      <button>Check Rooms</button>

      <div className="why_us">
        <h2>Why us?</h2>
        <ul>
          <li>24/7 in-room dining with a diverse menu.</li>
          <li>A delicious breakfast start to the day.</li>
          <li>Indoor or outdoor pool for relaxation and exercise.</li>
          <li>High-speed internet access throughout the property.</li>
          <li>Daily cleaning and turn-down service.</li>
        </ul>
      </div>
      {/* <Suites/> */}
      <Footer />
    </div>
  );
}
