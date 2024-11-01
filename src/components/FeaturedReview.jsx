import React, { useEffect, useState } from "react";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./featuredReview.css";

export default function FeaturedReview() {
  const [reviews, setReviews] = useState([]);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const navigate = useNavigate();
  const db = getFirestore();

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const reviewsCollection = collection(db, "reviews");
        const reviewsSnapshot = await getDocs(reviewsCollection);
        const reviewsList = reviewsSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setReviews(reviewsList);
      } catch (error) {
        console.error("Error fetching reviews: ", error);
      }
    };

    fetchReviews();
  }, [db]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentReviewIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [reviews.length]);

  const renderStars = (rating) => {
    const fullStar = "★";
    const emptyStar = "☆";
    return Array.from({ length: 5 }, (_, i) =>
      i < rating ? fullStar : emptyStar
    ).join("");
  };

  return (
    <div className="featured-review">
      {reviews.length > 0 ? (
        <>
          <h2>Reviews</h2>
          <br />
          <p className="review-text">
            <strong className="rating-label">Rating:</strong>{" "}
            <span className="stars">
              {renderStars(reviews[currentReviewIndex].rating)}
            </span>
          </p>

          <p className="review-text">
            <strong>Review:</strong> {reviews[currentReviewIndex].review}
          </p>

          <a className="see-more-link" onClick={() => navigate("/reviewsList")}>
            See more...
          </a>
        </>
      ) : (
        <p>No reviews to display.</p>
      )}
    </div>
  );
}
