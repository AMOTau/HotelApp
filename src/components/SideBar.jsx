import React from 'react';
import "./sidebar.css";
import AccountHolder from './AccountHolder';

export default function Sidebar({ isOpen, onClose, children }) {
  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebarContent">
      <AccountHolder />
        <button onClick={onClose} className="closeButton">Close</button>
        {children}
      </div>
    </div>
  );
}
