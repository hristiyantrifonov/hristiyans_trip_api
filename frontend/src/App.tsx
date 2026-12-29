import { useEffect, useState } from "react";
import { fetchAllTrips } from "./api/trips";
import TripCard from "./components/TripCard";
import type { TripSummary } from "./types";

export default function App() {
    const [trips, setTrips] = useState<TripSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetchAllTrips()
            .then((response) => setTrips(response.data))
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main>
          <div id="ui-header">
            <h2>Welcome to Hristiyan's Trip API</h2>
            <hr/>
          </div>

          {loading && <p>Loading…</p>}
          {error && <p>Could not load trips.</p>}

          <div className="trip-grid">
              {trips.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
              ))}
          </div>

          <div id="ui-footer">
            <hr/>
            {/*  TODO add pagination here*/}
          </div>

        </main>
    );
}