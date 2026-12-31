import { useState } from "react";
import { fetchTripDetails } from "../api/trips";
import type { TripDetail, TripSummary } from "../types";
import TripRating from "./TripRating";

interface TripCardProps {
  trip: TripSummary;
}

export default function TripCard({ trip }: TripCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [detail, setDetail] = useState<TripDetail | null>(null);
  const [detailFailed, setDetailFailed] = useState(false);

  function handleToggle() {
    setExpanded(!expanded);

    // The trips list has no long_description, so load it the first time it is opened
    if (!expanded && !detail) {
      setDetailFailed(false);
      fetchTripDetails(trip.id)
        .then(setDetail)
        .catch(() => setDetailFailed(true));
    }
  }

  function renderDescription() {
    if (detailFailed) return "Could not load the description.";
    if (!detail) return "Loading…";
    return detail.long_description || "No description yet.";
  }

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
        {expanded && <p className="trip-long-description">{renderDescription()}</p>}
        <button className="details-toggle" aria-expanded={expanded} onClick={handleToggle}>
          Details <span className="chevron" aria-hidden="true" />
        </button>
      </article>
  );
}
