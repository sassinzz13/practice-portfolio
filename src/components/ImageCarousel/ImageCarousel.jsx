import React from "react";
import "./ImageCarousel.css";
import me from "../../images/stroberi.png";
import em from "../../images/jellycioso.png";
import { useState } from "react";

// can be deleted its not used
const ImageCarousel = () => {
  const carouselImages = [
    { id: 1, src: me, title: "Image 1" },
    { id: 2, src: em, title: "Image 2" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  return (
    // IMage carousel
    <div className="carousel">
        {/* Right arrow */}
      <button
        className="arrow left"
        onClick={prevImage}
        aria-label="Previous image"
      >
        ◀
      </button>

      {/* THe main image carousel */}
      <div className="carousel-image-wrapper">
        {carouselImages.map((item, index) => (
          <img
            key={item.id}
            src={item.src}
            alt={item.title}
            className={`carousel-image ${
              index === currentIndex ? "active" : ""
            }`}
          />
        ))}
      </div>

      {/* Right button */}
      <button
        className="arrow right"
        onClick={nextImage}
        aria-label="Next image"
      >
        ▶
      </button>
    </div>
  );
};

export default ImageCarousel;
