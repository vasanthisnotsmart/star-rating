import { FaStar } from "react-icons/fa";

import { useState } from "react";
import "./style.css";
export default function Stars({ noOfStars = 5 }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  function HandleClick(index) {
    setRating(index);
  }
  function HandleMouseEnter(index) {
    setHover(index);
  }
  function HandleMouseLeave() {
    setHover(rating);
  }
  return (
    <div className="container">
      {[...Array(noOfStars)].map((_, index) => {
        index += 1;
        return (
          <FaStar
            key={index}
            className={index <= (hover || rating) ? "active" : "inactive"}
            onClick={() => HandleClick(index)}
            onMouseMove={() => HandleMouseEnter(index)}
            onMouseLeave={() => HandleMouseLeave()}
            size={40}
          />
        );
      })}
    </div>
  );
}
