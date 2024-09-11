import React from 'react';
import { useNavigate } from 'react-router-dom';
import './navbar.css';
import { FaCartPlus } from "react-icons/fa";

export default function Navbar({ setSearchQuery }) {
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <nav className="navbar">
      <FaCartPlus onClick={() => navigate('/addItems')} className="cart"/>
      <input
        type="text"
        placeholder="Search item by name..."
        onChange={handleSearchChange}
      />
    </nav>
  );
}
