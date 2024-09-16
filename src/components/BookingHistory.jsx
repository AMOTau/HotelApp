import React, { useState, useEffect } from "react";
import { useAuth } from "../context/authContext";
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import ReviewForm from "./ReviewForm"; // Import the ReviewForm component
import "./bookingHistory.css";

export default function BookingHistory() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const db = getFirestore();

  useEffect(() => {
    const fetchBookings = async () => {
      if (currentUser) {
        const bookingsCollection = collection(db, "bookings");
        const q = query(
          bookingsCollection,
          where("userId", "==", currentUser.uid)
        );
        const querySnapshot = await getDocs(q);
        const userBookings = await Promise.all(
          querySnapshot.docs.map(async (doc) => {
            const bookingData = doc.data();
            const reviewsCollection = collection(db, "reviews");
            const reviewsQuery = query(
              reviewsCollection,
              where("bookingId", "==", doc.id)
            );
            const reviewsSnapshot = await getDocs(reviewsQuery);
            const reviews = reviewsSnapshot.docs.map((reviewDoc) =>
              reviewDoc.data()
            );
            return { ...bookingData, reviews, id: doc.id };
          })
        );
        setBookings(userBookings);
      }
    };

    fetchBookings();
  }, [currentUser, db]);

  const handleReviewSubmit = (newReview) => {
    setBookings((prevBookings) =>
      prevBookings.map((booking) =>
        booking.id === selectedBookingId
          ? {
              ...booking,
              reviews: [...booking.reviews, newReview],
            }
          : booking
      )
    );
  };

  const handleCloseForm = () => {
    setSelectedBookingId(null); // Close the review form by setting selectedBookingId to null
  };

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
            <div className="reviewsSection">
              <h3>Reviews:</h3>
              {booking.reviews.length > 0 ? (
                booking.reviews.map((review, reviewIndex) => (
                  <div key={reviewIndex} className="review">
                    <div className="rating">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`star ${
                            star <= review.rating ? "filled" : ""
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p>{review.review}</p>
                  </div>
                ))
              ) : (
                <p>No reviews available.</p>
              )}

              {selectedBookingId === booking.id && (
                <ReviewForm
                  bookingId={booking.id}
                  onReviewSubmit={handleReviewSubmit}
                  onClose={handleCloseForm}
                />
              )}
              {selectedBookingId !== booking.id && (
                <button onClick={() => setSelectedBookingId(booking.id)}>
                  Leave a Review
                </button>
              )}
            </div>
          </div>
        ))
      ) : (
        <p>No bookings found.</p>
      )}
    </div>
  );
}
