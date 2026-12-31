import type { TripDetail, TripsResponse } from "../types";
import type { SortingOption } from "../components/SortingSelect";

export async function fetchTrips(page: number, sortingOption: SortingOption): Promise<TripsResponse> {
  const [sort, order] = sortingOption.split("-");

  // Handle the URL parameters (i.e. with the below code generates a request like /api/v1/trips?sort=rating&order=asc&page=1
  const params = new URLSearchParams({ page: String(page), sort: sort, order: order });

  const response = await fetch(`/api/v1/trips?${params}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export async function fetchTripDetails(id: number): Promise<TripDetail> {
  const response = await fetch(`/api/v1/trips/${id}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const { data } = await response.json();
  return data;
}
