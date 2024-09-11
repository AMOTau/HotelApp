import React from 'react';
import './sidebar.css';
import { TbLogout } from "react-icons/tb";
import { Link } from 'react-router-dom';

export default function Sidebar({ categories, onSelectCategory }) {
  return (
    <div className="sidebar">
      <h2>Categories</h2>
      <ul className="list top">
        {categories.map(category => (
          <li key={category} onClick={() => onSelectCategory(category)}>
            {category}
          </li>
        ))}
      </ul>
      <div className="bottom">
      <Link to="/logout" className="logout-button-nav">
        <TbLogout />Logout
      </Link>
      </div>
    </div>
  );
}
