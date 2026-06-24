import os
import time
import requests
from dotenv import load_dotenv

load_dotenv()

TMDB_BASE    = "https://api.themoviedb.org/3"
ACCESS_TOKEN = os.getenv("TMDB_ACCESS_TOKEN")

HEADERS = {
    "accept":        "application/json",
    "Authorization": f"Bearer {ACCESS_TOKEN}",
}

# Persistent session — reuses connections instead of opening a new one every call
_session = requests.Session()
_session.headers.update(HEADERS)


def _get(endpoint: str, params: dict = None, retries: int = 5) -> dict:
    if not ACCESS_TOKEN:
        raise RuntimeError("TMDB_ACCESS_TOKEN is not set in .env")

    url = f"{TMDB_BASE}{endpoint}"
    params_tuples = list(params.items()) if params else None

    last_error = None
    for attempt in range(retries):
        try:
            response = _session.get(url, params=params_tuples, timeout=8)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            last_error = e
            print(f"TMDB request failed (attempt {attempt + 1}/{retries}): {e}")
            time.sleep(0.3 * (attempt + 1))

    raise last_error


def discover(endpoint: str, params: dict) -> dict:
    return _get(f"/discover/{endpoint}", params)


def get_details(endpoint: str, tmdb_id: int) -> dict:
    return _get(
        f"/{endpoint}/{tmdb_id}",
        {"append_to_response": "videos,watch/providers"},
    )


def get_trending(media_type: str = "all", time_window: str = "week") -> dict:
    return _get(f"/trending/{media_type}/{time_window}")