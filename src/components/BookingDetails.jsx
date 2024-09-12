import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';
import "./bookingDetails.css";

export default function BookingDetails() {
  const location = useLocation();
  const { room } = location.state || {};
  const { checkInDate, checkOutDate, visitors } = useSelector((state) => state.booking);
  const [nights, setNights] = useState(1);
  const [totalPrice, setTotalPrice] = useState(room ? room.price : 0);
  const navigate = useNavigate();

  useEffect(() => {
    if (checkInDate && checkOutDate) {
      const checkIn = new Date(checkInDate);
      const checkOut = new Date(checkOutDate);
      const timeDifference = checkOut - checkIn;
      const daysDifference = timeDifference / (1000 * 3600 * 24);
      setNights(daysDifference);
    }
  }, [checkInDate, checkOutDate]);

  useEffect(() => {
    if (room) {
      setTotalPrice(room.price * nights);
    }
  }, [room, nights]);

  if (!room) {
    return <div>No room selected</div>;
  }

  const handleSubmit = () => {
    navigate('/signIn')
  }

  return (
    <div className="bookingDetailsContainer">
      <img src={room.main_image} alt={room.name} />

      <div className="bookingDetails">
        <h1>Experience Elevated Comfort</h1>
        <h3>{room.name}</h3>

        <ul>
          {room.description.split("\n").map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
        <p className="price2">
          <span className="perNight">Price per night: R {room.price}</span>
          <br />
          <br />
          <span className="total">Total Price: R {totalPrice}</span>
        </p>
        <div className="form">
          <label>Check-in:</label>
          <input type="date" defaultValue={checkInDate} /><br/><br/>
          <label>Check-out:</label>
          <input type="date" defaultValue={checkOutDate} /><br/><br/>
          <label>Nights:</label>
          <input type="number" value={nights} readOnly /><br/><br/>
          <label>Occupants:</label>
          <input type="number" defaultValue={visitors} />
        </div>
        <div className="bookingBottom">
            <p>Book now and elevate your stay with us!</p>
            <button onClick={handleSubmit}>Book Now</button>
        </div>
      </div>
    </div>
  );
}
