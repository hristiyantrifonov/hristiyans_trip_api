# Documentation for Hristiyan's Trip API

Implements a simple API Rails application that runs in a Docker container and allows for trips viewing, creation, sorting and searching.
It also has a background job that analyzes average trip rating and uses caching for better user experience.

There is also a small React UI in the `frontend` folder that shows the trips and allows for sorting, pagination and viewing more details about each trip.

The app is built using
- ruby 3.3.6
- Rails 8.1.2
- Docker version 27.5.1
- PostgreSQL 16
- React 19, TypeScript and Vite 6 (needs Node 18.18 or newer)

# How to set up and run locally

To see the full application you need two things running at the same time, each in its own terminal
1. The Rails API on port `3000`
2. The React UI (with Vite) on port `5173`

## 1. Run the Rails API

### With Docker

The application ships with production-ready `Dockerfile` and development-ready `Dockerfile.dev`

To build the docker container (with Dockerfile.dev) and run the application locally you can use command:

```
docker compose up --build
```

The application should start running and you can see the result in `http://localhost:3000/api/v1/trips`

### Without Docker

If you already have the required installs locally (Ruby and a running PostgreSQL) you can run through those steps instead

- Install gems with Bundler

```
bundle install
```

- Run the migrations to create the database and get all the necessary DB changes in

```
bin/rails db:migrate
```

- Seed the database with the repo-provided seed file (adds 20 trips with various ratings)

```
bin/rails db:seed
```

- Run the Trips API using

```
bin/rails server
```

## 2. Run the React UI

Keep the Rails API running and open a second terminal. The UI is not part of the Docker setup, so those steps are the same whichever way you started the API.

- Go to the frontend folder

```
cd frontend
```

- If you use nvm, switch to the Node version from the `.nvmrc` file (run `nvm install` first if you do not have it)

```
nvm use
```

- Install the packages

```
npm install
```

- Run the UI using

```
npm run dev
```

You can see the result in `http://localhost:5173`

If the page says "Could not load trips." check that the Rails API is still running on port `3000`

---

# How to run the test suite

Tests have been written to ensure API behaviour and components correctness. <br/>
Those include tests for Trip model validations; Trips creation; POST and GET requests behaviour; background job correctness and API refusal of incorrect inputs.

Tests can be ran using command

```
bundle exec rspec
```

The React UI does not have automated tests yet, but you can check the types and the production build from the `frontend` folder using

```
npm run build
```

---

# Versioning

The api is built so that future versioning of various components is seamless. <br/>
The current repository is at `v1` and changing to future versions could be done by making the respective edits to the `namespace` of `routes.rb`

---

# Design decisions and trade-offs

### Architecture
- API-only Rails app — No views, just JSON responses; the UI is a separate React app
- Versioned API (/api/v1/) — Allows future backwards compatibility
- Simple REST — Only index, show, create (no update/delete exposed)

### Data Layer
- Single model (Trip)
- Validation on fields — URI format for image_url, ratings allowed from 1 to 5
- Database indexes on rating and image_url for query performance

### Query Handling
- Query Object pattern (TripsQuery) — Separates query logic from controller
- Parameterized queries — Prevents SQL injection
- Pagination with MAX_PER_PAGE=20 — Limits DB load
- ILIKE for searching functionality — Case-insensitive

### Caching Strategy
- 1-minute cache on index — Fast reads, but stale data for up to 60s
- Cache versioning with bump — Manual cache invalidation on creation of a new trip
- Trade-off: Simplicity over consistency; I built on the assumption that the API will be read-heavy

### Serializers
 - Two serializers (TripSummarySerializer, TripDetailSerializer) — Different payloads for listing all trips vs detailed views                                      
 - Manual serialization — No gem dependency (e.g., active_model_serializers), but more boilerplate

### Async Processing
 - Background job for avg rating calculation — The job just logs, doesn't store result

### Frontend
- React with Vite — One page on top of an existing API, so no need for server rendering or a bigger framework
- Vite proxy for `/api` — The browser talks to a single address during development, so no CORS setup is needed
- Sorting and pagination done by the API — The browser only has one page of trips, so it can't sort all of them
- Long description loaded on demand — Fetched from the show endpoint the first time "Details" is opened
- TypeScript types written by hand — Simple, but they need to be updated when a serializer changes

---

# Improvements over time

We could have the background job be more complex and start to store the average rating result for easier reference and statistics

Additionally we could build upon the production-ready Dockerfile to make sure that Solid Queue database requirements are done automatically instead of
relying on a programmer to pre-setup the database.

For the UI we could add component tests, use the search and minimum rating filter that the API already supports, and add a form for creating trips.

The UI currently runs only in development. For production Rails could serve the built React files from `public`, so both are on the same address.
