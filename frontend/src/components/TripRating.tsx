const MAX_RATING = 5;

interface RatingProps {
  rating: number;
}

export default function TripRating({ rating }: RatingProps) {
  return (
    <p>
      Rated:{" "}
      <span className="trip-rating-stars">
        {"★".repeat(rating)}
        {"☆".repeat(MAX_RATING - rating)}
      </span>
    </p>
  );
}