import React, { useState } from 'react';
import { getFirestore, collection, addDoc } from "firebase/firestore";
import "./reviewForm.css";

export default function ReviewForm({ bookingId, onReviewSubmit, onClose }) {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const db = getFirestore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "reviews"), {
        bookingId,
        rating,
        review,
        timestamp: new Date()
      });
      setRating(0);
      setReview('');
      if (onReviewSubmit) {
        onReviewSubmit({ rating, review });
      }
      if (onClose) {
        onClose(); // Call onClose to hide the form
      }
    } catch (error) {
      console.error("Error adding review: ", error);
    }
  };

  const handleCancel = () => {
    if (onClose) {
      onClose(); // Call onClose to hide the form
    }
  };

  return (
    <form onSubmit={handleSubmit} className="reviewForm">
      <label>
        Rating:
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value={0}>Select Rating</option>
          {[1, 2, 3, 4, 5].map((star) => (
            <option key={star} value={star}>{star}</option>
          ))}
        </select>
      </label>
      <label>
        Review:
        <textarea value={review} onChange={(e) => setReview(e.target.value)} required />
      </label>
      <div className="reviewFormButtons">
        <button type="submit">Submit Review</button>
        <button type="button" onClick={handleCancel} className="cancelButton">Cancel</button>
      </div>
    </form>
  );
}
