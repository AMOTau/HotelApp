import React, { useEffect, useState } from "react";
import "./AmenitiesSlider.css";

const AmenitiesSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="amenities-slider">
      <div
        className="image-container"
        style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
      >
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Amenity ${index + 1}`}
            className={`amenity-image ${
              index === (currentIndex + 1) % images.length ? "active" : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default AmenitiesSlider;
