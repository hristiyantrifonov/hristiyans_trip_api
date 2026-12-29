import type { TripSummary } from "../types";

interface TripCardProps {
  trip: TripSummary;
}

export default function TripCard({ trip }: TripCardProps) {
  return <article>{trip.name}</article>;
}
