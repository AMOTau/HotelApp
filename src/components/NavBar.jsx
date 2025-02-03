import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./navBar.css";
import { doSignOut } from "../firebase/auth";
import { useAuth } from "../context/authContext";
import logo from "../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuth();
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { room } = location.state || {};

  const handleSignOut = async () => {
    try {
      await doSignOut();
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleBookingDetailsClick = () => {
    let storedRoom = localStorage.getItem("selectedRoom");
    storedRoom = storedRoom ? JSON.parse(storedRoom) : null;
  
    const roomToNavigate = room || storedRoom;
  
    console.log("Navigating to booking details with room:", roomToNavigate);
  
    if (roomToNavigate) {
      navigate("/bookingDetails", { state: { room: roomToNavigate } });
    } else {
      console.log("No room selected, navigating without state.");
      navigate("/bookingDetails");
    }
  };
  

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link className="nav-logo" to="/suites">
          <img src={logo} alt="Logo" className="nav-logo" />
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={menuOpen ? "nav-menu active" : "nav-menu"}>
          <li className="nav-item">
            <Link to="/" className="nav-linkss" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-linkss" onClick={() => setMenuOpen(false)}>
              Contact Us
            </Link>
          </li>
          <li className="nav-item">
            <span className="nav-linkss" onClick={toggleDropdown}>
              {currentUser ? currentUser.names : "Guest"}
            </span>
            {dropdownVisible && currentUser && (
              <div className="dropdown-menu">
                <Link to="/bookingHistory" className="dropdown-item" onClick={() => setMenuOpen(false)}>
                  Booking History
                </Link>
               
                <Link to="/favorites" className="dropdown-item" onClick={() => setMenuOpen(false)}>
                  Favorites
                </Link>
                <Link to="/editProfile" className="dropdown-item" onClick={() => setMenuOpen(false)}>
                  Edit Profile
                </Link>
                <span className="dropdown-item" onClick={handleSignOut}>
                  Sign Out
                </span>
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}
