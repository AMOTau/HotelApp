import React from "react";
import "./AmenitiesSlider.css";

const AmenitiesSlider = ({ images }) => {
  return (
    <div className="amenities-slider">
      <div className="image-container">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Amenity ${index + 1}`}
            className="amenity-image"
          />
        ))}
      </div>
    </div>
  );
};

export default AmenitiesSlider;
