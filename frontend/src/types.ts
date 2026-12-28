// Mirrors TripSummarySerializer
export interface TripSummary {
  id: number;
  name: string;
  image_url: string | null;
  short_description: string | null;
  rating: number;
}

// Mirrors TripDetailSerializer
export interface TripDetail extends TripSummary {
  long_description: string | null;
  last_updated_at: string;
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total_trips: number;
  total_pages: number;
}

export interface TripsResponse {
  data: TripSummary[];
  meta: Pagination;
}
