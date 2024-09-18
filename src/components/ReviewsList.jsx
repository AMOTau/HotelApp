import React, { useEffect, useState } from 'react';
import { getFirestore, collection, getDocs, doc, getDoc } from "firebase/firestore"; // Ensure doc is imported correctly
import { useNavigate } from 'react-router-dom'; 
import "./reviewsList.css";

export default function ReviewsList() {
  const [reviews, setReviews] = useState([]);
  const db = getFirestore();
  const navigate = useNavigate(); 

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const reviewsCollection = collection(db, "reviews");
        const reviewsSnapshot = await getDocs(reviewsCollection);
        
        const reviewsList = await Promise.all(reviewsSnapshot.docs.map(async (reviewDoc) => {
          const reviewData = reviewDoc.data();

          console.log("Booking ID: ", reviewData.bookingId);

          let suite = "Suite information not available";
          if (reviewData.bookingId) {
            try {
              const bookingDocRef = doc(db, "bookings", reviewData.bookingId);
              const bookingDoc = await getDoc(bookingDocRef);
              if (bookingDoc.exists()) {
                suite= bookingDoc.data().suite || "Suite information not available";
              }
            } catch (error) {
              console.error("Error fetching booking: ", error);
            }
          }
          
          return { id: reviewDoc.id, suite, ...reviewData };
        }));
        
        setReviews(reviewsList);
      } catch (error) {
        console.error("Error fetching reviews: ", error);
      }
    };

    fetchReviews();
  }, [db]);

  const renderStars = (rating) => {
    const fullStar = '★';  
    const emptyStar = '☆'; 
    
    let stars = '';
    for (let i = 0; i < 5; i++) {
      stars += i < rating ? fullStar : emptyStar;
    }
    
    return stars;
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="reviewsList">
      <h2>Customer Reviews</h2>
      <button onClick={handleBack} className="backButton">Back</button> 
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <ul>
          {reviews.map((review) => (
            <li key={review.id}>
              <p><strong>Suite:</strong> {review.suiteName}</p>
              <p><strong>Rating:</strong> <span className="stars">{renderStars(review.rating)}</span></p>
              <p><strong>Review:</strong> {review.review}</p>
              <p><small><strong>Submitted on:</strong> 
                {review.timestamp && review.timestamp.seconds 
                  ? new Date(review.timestamp.seconds * 1000).toLocaleString() 
                  : "No timestamp available"}
              </small></p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
