import type { TripsResponse } from "../types";

export async function fetchAllTrips(page: number): Promise<TripsResponse> {
  const response = await fetch(`/api/v1/trips?page=${page}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}