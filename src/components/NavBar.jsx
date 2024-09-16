import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './navBar.css';
import { doSignOut } from '../firebase/auth';
import { useAuth } from '../context/authContext';
import logo from '../assets/logo.png';

export default function NavBar() {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [dropdownVisible, setDropdownVisible] = useState(false);

    const handleSignOut = async () => {
        try {
            await doSignOut();
            navigate('/');
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    const toggleDropdown = () => {
        setDropdownVisible(!dropdownVisible);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link className="navbar-logo">
                    <img src={logo} className="logo" />
                </Link>
                <ul className="nav-menu">
                    <li className="nav-item">
                        <Link to="/about" className="nav-links">
                            About
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/contact" className="nav-links">
                            Contact
                        </Link>
                    </li>
                    <li className="nav-item">
                        <span className="nav-links" onClick={toggleDropdown}>
                            {currentUser ? currentUser.names : "Guest"}
                        </span>
                        {dropdownVisible && (
                            <div className="dropdown-menu">
                                <Link to="/booking-history" className="dropdown-item">
                                    Booking History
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
