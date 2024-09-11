import React from 'react';
import { useLocation } from 'react-router-dom';
import './itemDetails.css';
import { Link } from 'react-router-dom';
import { IoMdArrowBack } from 'react-icons/io';
import { FaClipboardList } from "react-icons/fa";


export default function ItemDetails() {
  const location = useLocation();
  const { item } = location.state;

  return (
    <div className="detailedItemContainer">
      <Link to="/viewItems">
      <IoMdArrowBack className="back_arrow"/>
      </Link>
      <h1>Item Details</h1>
      <div className="itemDetails">
        <h2 className="theename"> {item.name}</h2>
        <strong className="names">Quantity:</strong> {item.quantity}<br/>
        <strong className="names">Brand:</strong> {item.brand}<br/>
        <strong className="names">Category:</strong> {item.category}<br/>
        <strong className="names">Notes:</strong> {item.notes}<br/>
       <FaClipboardList className="list_icon"/>
      </div>

    </div>
  );
}
