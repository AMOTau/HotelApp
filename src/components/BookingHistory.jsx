import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/authContext';
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";
import "./bookingHistory.css";

export default function BookingHistory() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const db = getFirestore();

  useEffect(() => {
    const fetchBookings = async () => {
      if (currentUser) {
        const bookingsCollection = collection(db, "bookings");
        const q = query(bookingsCollection, where("userId", "==", currentUser.uid));
        const querySnapshot = await getDocs(q);
        const userBookings = querySnapshot.docs.map(doc => doc.data());
        setBookings(userBookings);
      }
    };

    fetchBookings();
  }, [currentUser, db]);

  return (
    <div className="bookingHistoryContainer">
      <h1>Booking History</h1>
      {bookings.length > 0 ? (
        bookings.map((booking, index) => (
          <div key={index} className="bookingCard">
            <p>Suite: {booking.suite}</p>
            <p>Check-in: {booking.checkInDate}</p>
            <p>Check-out: {booking.checkOutDate}</p>
            <p>Visitors: {booking.visitors}</p>
            <p>Total Price: R {booking.totalPrice}</p>
          </div>
        ))
      ) : (
        <p>No bookings found.</p>
      )}
    </div>
  );
}
