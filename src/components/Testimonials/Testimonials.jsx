import React, { useState } from "react";
import man1 from "../../images/stock/man1.jpg";
import man2 from "../../images/stock/man2.jpg";
import "./Testimonials.css";
import FuzzyText from "../reactbits/FuzzyText/FuzzyText";

const Testimonials = () => {
  const testimonials = [
    {
      image: man1,
      name: "Ethan Spencer",
      role: "Business Man",
      quote: `Very solid, Very communicative and most of all very friendly. Delivers on time very splendid.`,
      rating: 5,
    },
    {
      image: man2,
      name: "Rick Morty",
      role: "I.T Expert",
      quote: "Really awesome",
      rating: 5,
    },
  ];

  const [userRating, setUserRating] = useState(0);

  const handleRatingChange = (e) => {
    setUserRating(parseInt(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for rating ${userRating} stars!`);
    setUserRating(0); // reset after submit
  };

  return (
    <div className="reviews-container" id="testimonials">
      <div className="ascii-heading-wrapper">
        <FuzzyText baseIntensity={0.1} hoverIntensity={0.5} enableHover={true}>
          Testimonials
        </FuzzyText>
      </div>

      <div className="reviews-grid">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="review-card">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="review-image"
            />
            <p className="review-name">{testimonial.name}</p>
            {testimonial.role && (
              <p className="review-role">{testimonial.role}</p>
            )}
            <p className="review-quote">{testimonial.quote}</p>
            <p className="review-rating">
              {"★".repeat(testimonial.rating)}
              {"☆".repeat(5 - testimonial.rating)}
            </p>
          </div>
        ))}
      </div>

      {/* Rate Me Section */}
      <form className="rate-me-form" onSubmit={handleSubmit}>
        <h3>Rate Me</h3>
        <div className="radio-buttons">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star}>
              <input
                type="radio"
                name="rating"
                value={star}
                checked={userRating === star}
                onChange={handleRatingChange}
              />
              {star} ★
            </label>
          ))}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Testimonials;
