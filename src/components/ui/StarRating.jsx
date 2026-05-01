import { Star, StarHalf } from "lucide-react";
import React from "react";

const StarRating = ({ rating = 3.5, showLabel }) => {
  return (
    <div className="flex gap-1.5 items-center py-2">
      {Array.from({ length: 5 }).map((_, index) => {
        const starValue = index + 1;
        console.log(starValue);

        return (
          <div key={index + "star"}>
            {rating >= starValue ? (
              <Star fill="#ffc633" stroke="#ffc633" />
            ) : rating === starValue - 0.5 ? (
              <StarHalf fill="#ffc633" stroke="#ffc633" />
            ) : (
              <></>
            )}
          </div>
        );
      })}
      {showLabel && (
        <p className="text-lg">
          {rating}/<span className="text-black/60">5</span>
        </p>
      )}
    </div>
  );
};

export default StarRating;
