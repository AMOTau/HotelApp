import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { setBookingDetails } from '../redux/bookingSlice';
import Sidebar from './SideBar';
import NavBar from './NavBar';
import "./bookingDetails.css";

export default function BookingDetails() {
  const location = useLocation();
  const { room } = location.state || {};
  const dispatch = useDispatch();
  const { checkInDate: initialCheckInDate, checkOutDate: initialCheckOutDate, visitors } = useSelector((state) => state.booking);
  const [checkInDate, setCheckInDate] = useState(initialCheckInDate || '');
  const [checkOutDate, setCheckOutDate] = useState(initialCheckOutDate || '');
  const [nights, setNights] = useState(1);
  const [totalPrice, setTotalPrice] = useState(room ? room.price : 0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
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

  const handleCheckInChange = (e) => {
    const selectedDate = e.target.value;
    setCheckInDate(selectedDate);

    if (checkOutDate && new Date(checkOutDate) < new Date(selectedDate)) {
      setCheckOutDate('');
    }
  };

  const handleCheckOutChange = (e) => {
    const selectedDate = e.target.value;
    setCheckOutDate(selectedDate);
  };

  if (!room) {
    return <div>No room selected</div>;
  }

  const handleSubmit = () => {
    dispatch(setBookingDetails({
      checkInDate,
      checkOutDate,
      visitors,
      suite: room.name,
      nights,
      totalPrice,
    }));
    setIsSidebarOpen(true); 
  };

  const handleOpenSidebar = () => {
    setIsSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      <NavBar />
      <div className={`overlay ${isSidebarOpen ? 'open' : ''}`} onClick={handleCloseSidebar}></div>
      <div className="bookingDetailsContainer">
        <div className="bookingDetailsContent">
          <img src={room.main_image} alt={room.name} />
          <div className="bookingDetails">
            <h2>{room.name}</h2><br/>
            <ul>
              {room.description.split("\n").map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul><br/><br/>
            <p className="price2">
              <span className="perNight">Price per night: <strong>R {room.price}</strong></span>
              <br />
              <br />
              <span className="total">Total Price: <strong>R {totalPrice}</strong></span>
            </p>
          </div>
        </div>
        <div className="form">
          <label>Check-in:</label>
          <input type="date" value={checkInDate} onChange={handleCheckInChange} min={today} />
          <label>Check-out:</label>
          <input type="date" value={checkOutDate} onChange={handleCheckOutChange} min={checkInDate} />
          <label>Nights:</label>
          <input type="number" value={nights} readOnly />
          <label>Occupants:</label>
          <input type="number" defaultValue={visitors} />
        </div>
        <div className="bookingBottom">
          <p>Book now and elevate your stay with us!</p>
          <button onClick={handleSubmit}>Book Now</button>
        </div>

        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        >
        </Sidebar>
      </div>
    </div>
  );
}
