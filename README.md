# NextUp

Stop scrolling. Start watching.

NextUp is a personal streaming guide that helps you decide what to watch tonight. Filter by genre, platform, language, duration, year, and content rating, then browse TMDB-backed recommendations—or let the app pick something for you at random.

## Features

- **Discover** — Multi-step filter flow for movies, TV series, mini series, anime, and documentaries
- **Regional streaming** — Platform options adapt to your region (US, IN, GB, CA, AU, DE, FR, JP, KR, BR)
- **Smart recommendations** — Backend translates filters into TMDB discover queries with post-filtering for multi-language support
- **Rich title cards** — Posters, ratings, trailers, runtime, genres, and where-to-watch info
- **Pick For Me** — Flip-a-card random picker built from trending titles
- **Trending feed** — Homepage carousel of what's popular this week

## Tech Stack

| Layer    | Stack                                      |
| -------- | ------------------------------------------ |
| Frontend | React 19, Vite 8                           |
| Backend  | Python 3, Flask 3, Flask-CORS              |
| Data     | [The Movie Database (TMDB) API v3](https://developer.themoviedb.org/docs) |

## Project Structure

```
nextup/
├── backend/
│   ├── app.py                 # Flask entry point (port 5001)
│   ├── requirements.txt
│   ├── .env                   # TMDB credentials (not committed)
│   ├── config/
│   │   └── tmdb_maps.py       # Content-type → TMDB endpoint mappings
│   ├── routes/
│   │   └── api.py             # REST API routes
│   └── services/
│       ├── tmdb_client.py     # TMDB HTTP client
│       └── recommender.py     # Filter → query builder & formatter
└── frontend/
    ├── src/
    │   ├── App.jsx            # Page routing (home, filter, results, pick)
    │   ├── components/        # Nav, MovieCard, etc.
    │   ├── pages/             # HomePage, FilterPage, ResultsPage, PickerPage
    │   ├── data/
    │   │   └── filterOptions.js
    │   └── services/
    │       └── api.js         # Backend API client
    └── vite.config.js
```

## Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- A [TMDB API access token](https://www.themoviedb.org/settings/api) (v4 read token)

## Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd nextup
```

### 2. Backend setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env` with your TMDB token:

```env
TMDB_ACCESS_TOKEN=your_tmdb_v4_read_access_token
```

Start the API server:

```bash
python app.py
```

The backend runs at **http://127.0.0.1:5001**.

### 3. Frontend setup

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at **http://localhost:5173**.

Open that URL in your browser. Both servers must be running for the app to work.

## API Endpoints

| Method | Path                              | Description                          |
| ------ | --------------------------------- | ------------------------------------ |
| `GET`  | `/api/trending`                   | Trending movies and TV this week     |
| `POST` | `/api/recommendations`            | Filtered discover results (paginated)|
| `GET`  | `/api/details/:media_type/:id`    | Title details, trailer, platforms    |

### POST `/api/recommendations` body

```json
{
  "contentType": "movie",
  "region": "IN",
  "genres": [28, 12],
  "duration": { "min": 90, "max": 120, "label": "90 – 120 min" },
  "languages": ["en", "hi"],
  "platforms": [8, 9],
  "rating": "PG-13",
  "yearFrom": 2010,
  "yearTo": 2026,
  "page": 1
}
```

`contentType` is required. All other fields are optional.

## How It Works

1. **Home** — Browse trending titles and jump into discovery or the random picker.
2. **Discover** — Set your region and filters, then submit to fetch matches.
3. **Results** — Swipe through cards, dismiss titles you are not interested in, expand for trailers and streaming availability, or load more pages.
4. **Pick For Me** — A card-flip experience that reveals a random trending title when you cannot decide.

The backend maps user filters to TMDB's `/discover` endpoints, applies region-aware watch-provider filtering, and enriches individual titles with videos and provider data on demand.

## Scripts

**Frontend**

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start Vite dev server    |
| `npm run build` | Production build         |
| `npm run preview` | Preview production build |
| `npm run lint`  | Run ESLint               |

**Backend**

| Command         | Description              |
| --------------- | ------------------------ |
| `python app.py` | Start Flask on port 5001 |

## Environment Variables

| Variable              | Location        | Description                    |
| --------------------- | --------------- | ------------------------------ |
| `TMDB_ACCESS_TOKEN`   | `backend/.env`  | TMDB v4 read access token      |

## License

This project uses data from TMDB. See [TMDB's terms of use](https://www.themoviedb.org/documentation/api/terms-of-use) for attribution requirements when deploying publicly.
