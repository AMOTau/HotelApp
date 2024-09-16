import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setBookingDetails } from '../redux/bookingSlice';
import { useAuth } from '../context/authContext';
import './accountHolder.css';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { getFirestore, doc, updateDoc, setDoc } from 'firebase/firestore';
import emailjs from "emailjs-com";

export default function AccountHolder() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { checkInDate, checkOutDate, visitors, suite, nights, totalPrice, pricePerNight } = useSelector((state) => state.booking);
  const { currentUser, loading } = useAuth(); // Use loading state from authContext
  const db = getFirestore();

  const [localCheckInDate, setLocalCheckInDate] = useState(checkInDate);
  const [localCheckOutDate, setLocalCheckOutDate] = useState(checkOutDate);
  const [localVisitors, setLocalVisitors] = useState(visitors);
  const [name, setName] = useState(currentUser?.names || ""); // Initialize with currentUser
  const [paymentData, setPaymentData] = useState({ amount: totalPrice || 0 });

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.names || ""); // Ensure name updates if currentUser changes
    }
  }, [currentUser]);

  useEffect(() => {
    dispatch(setBookingDetails({
      checkInDate: localCheckInDate,
      checkOutDate: localCheckOutDate,
      visitors: localVisitors,
      suite,
      nights,
      totalPrice,
      pricePerNight,
    }));
  }, [localVisitors, localCheckInDate, localCheckOutDate, dispatch, suite, nights, totalPrice, pricePerNight]);

  const handleEditSuites = () => {
    navigate("/suitesEdit");
  };

  const handleFinish = async () => {
    dispatch(setBookingDetails({
      checkInDate: localCheckInDate,
      checkOutDate: localCheckOutDate,
      visitors: localVisitors,
      suite,
      nights,
      totalPrice,
      pricePerNight,
    }));

    if (currentUser) {
      try {
        const userDoc = doc(db, "users", currentUser.uid);
        await updateDoc(userDoc, { names: name });

        const bookingDoc = doc(db, "bookings", currentUser.uid);
        await setDoc(bookingDoc, {
          userId: currentUser.uid,
          email: currentUser.email,
          suite,
          checkInDate: localCheckInDate,
          checkOutDate: localCheckOutDate,
          visitors: localVisitors,
          totalPrice,
          availableUntil: localCheckOutDate
        });

        // const suiteDoc = doc(db, "suites", suite);
        // await updateDoc(suiteDoc, { available: false });
        emailjs.send('service_in5a5gp', 'template_rkuenic', {
          to_name: name,
          to_email: currentUser.email,
          suite: suite,
          check_in_date: localCheckInDate,
          check_out_date: localCheckOutDate,
          total_price: paymentData.amount.toFixed(2),
        }, 'rd9UFS_NAzBYEnbp2')
        .then(response => {
          console.log('Email sent successfully:', response);
          alert('Booking completed successfully. A confirmation email has been sent.');
        })
        .catch(error => {
          console.error('Error sending email:', error);
          alert('Failed to complete booking.');
        });

      } catch (error) {
        console.error("Error completing booking: ", error);
        alert("Failed to complete booking.");
      }
    }
  };

  useEffect(() => {
    const calculatedTotalPrice = totalPrice || (pricePerNight * nights);
    setPaymentData({ amount: calculatedTotalPrice });
  }, [totalPrice, nights, pricePerNight]);

  const initialOptions = {
    "client-id": "Afk0ERym3sN_V2tFG8BMyRz_eRZNolk3NN-f4GdPcaIBysgckO08NrHw0W_ZlUDKOHMVL7-H152VUAMm",
    currency: "USD",
    intent: "capture"
  };

  const createOrder = (data, actions) => {
    return actions.order.create({
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: paymentData.amount.toFixed(2),
          },
        },
      ],
    }).catch(error => console.error('Create order error:', error));
  };

  const onApprove = async (data, actions) => {
    return actions.order.capture().then(async (details) => {
      try {
        // Update the booking document to reflect the room's availability
        const bookingDoc = doc(db, "bookings", currentUser.uid);
        await updateDoc(bookingDoc, {
          availableUntil: localCheckOutDate // Mark room unavailable until checkout date
        });

        alert("Transaction completed successfully.");
      } catch (error) {
        console.error('Error updating booking document:', error);
        alert("Failed to update booking document.");
      }
    }).catch(error => console.error('Capture order error:', error));
  };

  if (loading) {
    return <p>Loading...</p>; // Display a loading message while fetching user data
  }

  if (!currentUser) {
    return <p>Please log in to view this page.</p>; // Prompt to log in if user is not logged in
  }

  return (
    <div className="accountHolderContainer">
      <h1>Account Holder Information</h1>
      <label>Names:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Suite: {suite} <button onClick={handleEditSuites}>Edit</button></p>
      <p>Occupants: {localVisitors}</p>
      <p>Check-in: {localCheckInDate}</p>
      <p>Check-out: {localCheckOutDate}</p>
      <p>Nights: {nights}</p>
      <p>Total Price: R {paymentData.amount.toFixed(2)}</p>
      <button onClick={handleFinish}>Finish</button>
      <PayPalScriptProvider options={initialOptions}>
        <PayPalButtons createOrder={(data, actions) => createOrder(data, actions)}
          onApprove={(data, actions) => onApprove(data, actions)}/>
      </PayPalScriptProvider>
    </div>
  );
}
