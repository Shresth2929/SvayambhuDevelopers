import { useRef } from "react";
import "./Reviews.css";

import starFull from "../assets/fullStar.png";
import starHalf from "../assets/halfStar.png";
import arrow from "../assets/right-arrow.png";
import leftArrow from "../assets/left-arrow.png";

const reviews = [
  { name: "Manish Awasthi", rating: 4.5, text: "The construction quality was solid and timelines were mostly followed. A good experience overall." },
  { name: "Neelesh Chauhan", rating: 4, text: "Work was neat and organized. Minor delays but communication was clear." },
  { name: "Omprakash", rating: 3, text: "Design execution was good, though there were a few revisions needed." },
  { name: "RK Kannaujiya", rating: 4, text: "Happy with the final result. Team was responsive and cooperative." },
  { name: "Ravi Sankar", rating: 3.5, text: "Overall decent work. Some finishing details could have been better." },
  { name: "Sachin Mishra", rating: 4.5, text: "Very satisfied with the structure quality and transparency." },
  { name: "Ravi Sankar", rating: 3.5, text: "Good workmanship but project took slightly longer than expected." },
  { name: "Vijay Yadav", rating: 4, text: "Reliable team and quality materials used. Would recommend." }
];

const Reviews = ({ showArrows = false }) => {
  const sliderRef = useRef(null);

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };


  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 !== 0;

    return (
      <div className="stars">
        {[...Array(full)].map((_, i) => (
          <img key={i} src={starFull} alt="star" />
        ))}
        {half && <img src={starHalf} alt="half star" />}
      </div>
    );
  };

  return (
    <div className={`reviews-page ${showArrows ? "with-arrows" : ""}`}>
      <section className="reviews">
        <h2>What Our Clients Say</h2>
        <p className="subtitle">Hear from the people we’ve built for.</p>

        {/* ✅ ARROWS ONLY WHEN showArrows === true */}
        {showArrows && (
          <div className="reviews-arrows">
            <button className="reviews-arrow-btn left" onClick={scrollLeft}>
              <img src={leftArrow} alt="previous" />
            </button>

            <button className="reviews-arrow-btn right" onClick={scrollRight}>
              <img src={arrow} alt="next" />
            </button>
          </div>
        )}

        <div className="reviews-wrapper">
          <div className="reviews-slider" ref={sliderRef}>
            {reviews.map((review, index) => (
              <div className="review-card" key={index}>
                {renderStars(review.rating)}
                <h4>{review.name}</h4>
                <p>{review.text}</p>
              </div>
            ))}

          </div>
            <p className="mobile-swipe-hint">Swipe to see more →</p>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
