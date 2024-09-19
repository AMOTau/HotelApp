import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoCheckmarkDone } from "react-icons/io5";
import './successfulPayment.css';  

export default function SuccessfulPayment() {
  const navigate = useNavigate();

  const handleDone = () => {
    navigate('/suites'); 
  };

  return (
    <div className="successfulPaymentContainer">
      <h1><IoCheckmarkDone /> Payment Successful</h1>
      <button onClick={handleDone}>Done</button>
    </div>  
  );
}
