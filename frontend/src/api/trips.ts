import type { TripsResponse } from "../types";

export async function fetchAllTrips(): Promise<TripsResponse> {
  const response = await fetch("/api/v1/trips");
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}