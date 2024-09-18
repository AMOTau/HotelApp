import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setBookingDetails } from '../redux/bookingSlice';
import { useAuth } from '../context/authContext';
import './accountHolder.css';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { getFirestore, doc, updateDoc, setDoc } from 'firebase/firestore';
import emailjs from "emailjs-com";
import { Link } from 'react-router-dom';
import { CiEdit } from "react-icons/ci";

export default function AccountHolder() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { checkInDate, checkOutDate, visitors, suite, nights, totalPrice, pricePerNight } = useSelector((state) => state.booking);
  const { currentUser, loading } = useAuth(); 
  const db = getFirestore();

  const [localCheckInDate, setLocalCheckInDate] = useState(checkInDate);
  const [localCheckOutDate, setLocalCheckOutDate] = useState(checkOutDate);
  const [localVisitors, setLocalVisitors] = useState(visitors);
  const [name, setName] = useState(currentUser?.names || ""); 
  const [paymentData, setPaymentData] = useState({ amount: totalPrice || 0 });
  const [termsAccepted, setTermsAccepted] = useState(false); // State for checkbox

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.names || ""); 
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
          availableUntil: localCheckOutDate,  
          availabilityStatus: false 
        });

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
        
        const bookingDoc = doc(db, "bookings", currentUser.uid);
        await updateDoc(bookingDoc, {
          availableUntil: localCheckOutDate,
          availabilityStatus: false
        });

        alert("Transaction completed successfully.");
      } catch (error) {
        console.error('Error updating booking document:', error);
        alert("Failed to update booking document.");
      }
    }).catch(error => console.error('Capture order error:', error));
  };

  if (loading) {
    return <p>Loading...</p>; 
  }

  if (!currentUser) {
    return <p>Please log in to view this page.</p>; 
  }

  return (
    <div className="accountHolderContainer">
      <h1>Account Holder Information</h1>
      <p><b>Names:</b>{name}</p>
      {/* <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /> */}
      <p><b>Suite:</b> {suite} <CiEdit onClick={handleEditSuites} className='edit_icon'>Edit</CiEdit></p>
      <p><b>Occupants:</b> {localVisitors}</p>
      <p><b>Check-in: </b>{localCheckInDate}</p>
      <p><b>Check-out:</b> {localCheckOutDate}</p>
      <p><b>Nights:</b> {nights}</p>
      <p><b>Total Price:</b> R {paymentData.amount.toFixed(2)}</p>
      
      <div className="termsAndConditions">
        <input
          type="checkbox"
          id="terms"
          checked={termsAccepted}
          onChange={(e) => setTermsAccepted(e.target.checked)}
        />
        <label htmlFor="terms"> I agree to the <Link to="/termsAndConditions">Terms and Conditions</Link></label>
      </div>
      
      <button onClick={handleFinish} disabled={!termsAccepted}>Finish</button>
      
      {termsAccepted && (
        <PayPalScriptProvider options={initialOptions}>
          <PayPalButtons createOrder={(data, actions) => createOrder(data, actions)}
            onApprove={(data, actions) => onApprove(data, actions)} />
        </PayPalScriptProvider>
      )}
    </div>
  );
}
