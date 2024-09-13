import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import "./accountHolder.css";

export default function AccountHolder() {
  const navigate = useNavigate();
  const { checkInDate, checkOutDate, visitors, suite, nights, totalPrice } = useSelector((state) => state.booking);

  const handleEditSuites = () => {
    navigate("/suitesEdit");
  };

  return (
    <div className="accountHolderContainer">
      <h1>Account Holder Information</h1>
      <p>Names:</p>
      <p>Suite: {suite} <button onClick={handleEditSuites}>Edit</button></p>
      <p>Occupants: {visitors}</p>
      <p>Check-in: {checkInDate}</p>
      <p>Check-out: {checkOutDate}</p>
      <p>Nights: {nights}</p>
      <p>Total Price: R {totalPrice}</p>
      <button>Finish</button>
    </div>
  );
}
