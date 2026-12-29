import { useState } from "react";
import type { TripSummary } from "../types";
import TripRating from "./TripRating";

interface TripCardProps {
  trip: TripSummary;
}

export default function TripCard({ trip }: TripCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
      <article className="trip-card">
        {trip.image_url && !imageFailed ? (
            <img
                className="trip-image"
                src={trip.image_url}
                alt={trip.name}
                loading="lazy"
                onError={() => setImageFailed(true)}
            />
        ) : (
          <div className="trip-image" />
        )}
        {trip.name}
        <div className="trip-short-description">
          {trip.short_description}
        </div>
        <div className="trip-rating-section">
          <TripRating rating={trip.rating}/>
        </div>
      </article>
  );
}
