import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setCheckInDate,
  setCheckOutDate,
  setVisitors,
  setSuite,
} from "../redux/bookingSlice";
import { useNavigate } from "react-router-dom";
import { IoStarSharp } from "react-icons/io5";
import landingPic from "../assets/landing.jpg";
import logo from "../assets/logo.png";
import "./landingPage.css";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import { MdPool } from "react-icons/md";
import { IoWifiSharp } from "react-icons/io5";
import { IoFastFoodOutline } from "react-icons/io5";
import { MdLocalDining } from "react-icons/md";
import { MdOutlineCleaningServices } from "react-icons/md";
import why_us from "../assets/landing_why_us.jpg";

export default function LandingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { checkInDate, checkOutDate, visitors, suite } = useSelector(
    (state) => state.booking
  );

  const suiteMapping = {
    "Superior suite": "superiorRooms",
    "Single suite": "singleRooms",
    "Double suite": "doubleRooms",
    "Family suite": "familyRooms",
  };

  const today = new Date().toISOString().split("T")[0];

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (
      checkInDate &&
      checkOutDate &&
      new Date(checkOutDate) < new Date(checkInDate)
    ) {
      dispatch(setCheckOutDate(""));
    }
  }, [checkInDate, checkOutDate, dispatch]);

  const handleCheckRooms = () => {
    if (suite) {
      const suitePath = suiteMapping[suite];
      navigate(`/${suitePath}`, {
        state: { checkInDate, checkOutDate, visitors, suite },
      });
    } else {
      alert("Please select a suite.");
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="landingPageContainer">
      <div className="nav">
        <div className="logo-landing">
          {/* <img src={logo} alt="Logo" /> */}
        </div>
        <button className="hamburger" onClick={toggleMenu}>
          &#9776;
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/suites">
            <p className="nav-p">Suites</p>
          </Link>
          <Link to="/about">
            <p className="nav-p">About Us</p>
          </Link>
          <Link to="/contact">
            <p className="nav-p">Contact</p>
          </Link>
          <Link to="/signIn">
            <p className="nav-p">Sign In</p>
          </Link>
        </div>
      </div>

      <div className="landing-pic-container">
  <img src={landingPic} className="lImage" />
  <h1>The Bliss Hotel</h1>
  <p className="slogan">Where Comfort Meets Elegance</p>
  <div className="stars">
    <IoStarSharp />
    <IoStarSharp />
    <IoStarSharp />
    <IoStarSharp />
    <IoStarSharp />
  </div>
  <div className="box">
    <h2>Book Your Stay With Us</h2><br/>
    <div className="innerBox">
      <label>Check in:</label>
      <input
        type="date"
        value={checkInDate}
        onChange={(e) => dispatch(setCheckInDate(e.target.value))}
        min={today}
      />
    </div>
    <div className="innerBox">
      <label>Check out:</label>
      <input
        type="date"
        value={checkOutDate}
        onChange={(e) => dispatch(setCheckOutDate(e.target.value))}
        min={checkInDate || today}
      />
    </div>
    <div className="innerBox">
      <label>Visitors:</label>
      <input
        type="number"
        value={visitors}
        onChange={(e) => dispatch(setVisitors(e.target.value))}
      />
    </div>
    <div className="innerBox">
      <label>Suites:</label>
      <select
        name="suites"
        value={suite}
        onChange={(e) => dispatch(setSuite(e.target.value))}
        required
      >
        <option value="" hidden>
          --Select--
        </option>
        <option value="Superior suite">Superior suite</option>
        <option value="Single suite">Single suite</option>
        <option value="Double suite">Double suite</option>
        <option value="Family suite">Family suite</option>
      </select>
    </div>
    <button onClick={handleCheckRooms}>Check Availability</button>
  </div>


      </div>
      <div className="why_us">
        <h2>Why us?</h2>
        <div className="why_us_div">
          <div className="cardies">
            <div className="cardie">
              <MdLocalDining className="landing_icon" />
              24/7 in-room dining with a diverse menu.
            </div>
            <div className="cardie">
              <IoFastFoodOutline className="landing_icon" />A delicious
              breakfast starts the day.
            </div>
            <div className="cardie">
              <MdPool className="landing_icon" />
              Indoor or outdoor pool for relaxation and exercise.
            </div>
            <div className="cardie">
              <IoWifiSharp className="landing_icon" />
              High-speed internet access throughout the property.
            </div>
            <div className="cardie">
              <MdOutlineCleaningServices className="landing_icon" />
              Daily cleaning and turn-down service.
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
