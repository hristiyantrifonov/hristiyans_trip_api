import { useEffect, useState } from "react";
import { fetchTrips } from "./api/trips";
import TripCard from "./components/TripCard";
import Pagination from "./components/Pagination"
import type { SortingOption } from "./components/SortingSelect";
import type { TripSummary } from "./types";
import SortingSelect from "./components/SortingSelect";

export default function App() {
  const [trips, setTrips] = useState<TripSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [sortOption, setSortOption] = useState<SortingOption>("name-asc");

  useEffect(() => {
      fetchTrips(page, sortOption)
          .then(
            (response) => {
              setTrips(response.data)
              setTotalPages(response.meta.total_pages);
            }
          )
          .catch(
            () => setError(true)
          )
          .finally(
            () => setLoading(false)
          );
  }, [page, sortOption]); // re-running once 'page' changes

  function handlePageChange(newPage: number) {
    setLoading(true)
    setError(false)
    setPage(newPage)
  }

  function handleSortChange(newSort: SortingOption) {
    setLoading(true);
    setError(false);
    setSortOption(newSort);
    setPage(1);
  }

  return (
      <main>
        <div id="ui-header">
          <div className="header-row">
            <div id="project-heading">
              <h1>Trip API</h1>
              <p>by Hristiyan Trifonov</p>
            </div>
            <SortingSelect value={sortOption} disabled={loading} onChange={handleSortChange} />
          </div>
          <hr/>
        </div>

        {loading && <p>Loading…</p>}
        {error && <p>Could not load trips.</p>}

        {!error && (
          <div className="trip-grid">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}

        <div id="ui-footer">
          <hr/>
          {totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              disabled={loading}
              onPageChange={handlePageChange}
            />
          )}
        </div>

      </main>
  );
}