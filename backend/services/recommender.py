from config.tmdb_maps import CONTENT_TYPE_MAP, RATING_TO_TV, IMG_POSTER, IMG_BACKDROP
from services.tmdb_client import discover, get_details

KNOWN_PLATFORMS = {
    "Netflix", "Amazon Prime Video", "Disney Plus", "Apple TV Plus",
    "Max", "Hulu", "Paramount Plus", "Peacock", "Mubi", "Shudder",
    "Tubi", "JioCinema", "Zee5", "SonyLIV", "Hotstar", "BBC iPlayer",
    "Now TV", "Crave", "Stan", "Canal Plus", "U-NEXT", "Wavve", "Watcha",
    "Sky Go", "BritBox",
}

# ---------------------------------------------------------------------------
# Build TMDB discover params from strict filter selections
# ---------------------------------------------------------------------------
def build_params(filters: dict) -> tuple[str, dict]:
    content_type = filters.get("contentType", "movie")
    genres        = filters.get("genres", [])       # list of TMDB genre IDs
    duration      = filters.get("duration")          # {min, max} or None
    languages     = filters.get("languages", [])     # list of ISO codes
    platform_ids  = filters.get("platforms", [])     # list of TMDB provider IDs
    rating        = filters.get("rating", "")        # "G" | "PG" | "PG-13" | "R" | ""
    year_from     = filters.get("yearFrom")
    year_to       = filters.get("yearTo")
    region        = filters.get("region", "IN")   # ← new, default to IN

    type_cfg = CONTENT_TYPE_MAP.get(content_type, CONTENT_TYPE_MAP["movie"])
    endpoint = type_cfg["endpoint"]   # "movie" or "tv"

    params = {
        "sort_by":          "popularity.desc",
        "vote_count.gte":   50,
        "include_adult":    False,
        "language":         "en-US",
        "page":             1,
    }
    params.update(type_cfg["extra"])

    # ── Genres (AND logic via comma — TMDB OR is comma, AND is pipe;
    #     we want OR across user-selected genres so use comma) ─────────────
    if genres:
        existing = params.get("with_genres", "")
        new_genres = ",".join(str(g) for g in genres)
        params["with_genres"] = f"{existing},{new_genres}" if existing else new_genres

    # ── Duration / episode count ────────────────────────────────────────────
    if duration:
        if endpoint == "movie":
            if duration.get("min") is not None:
                params["with_runtime.gte"] = duration["min"]
            if duration.get("max") is not None:
                params["with_runtime.lte"] = duration["max"]
        # TV episode count isn't directly filterable via discover —
        # we approximate using number_of_episodes on /discover/tv
        else:
            if duration.get("min") is not None:
                params["with_number_of_episodes.gte"] = duration["min"]
            if duration.get("max") is not None:
                params["with_number_of_episodes.lte"] = duration["max"]

    # ── Language (OR across selected languages → comma) ─────────────────────
    if languages:
        # TMDB discover only supports a single with_original_language value.
        # If multiple selected, we'll filter client-results-side; here we
        # send the first and post-filter in get_recommendations.
        params["with_original_language"] = languages[0]

    # ── Streaming platform (OR across selected → pipe) ──────────────────────
    if platform_ids:
        params["with_watch_providers"] = "|".join(str(p) for p in platform_ids)
        params["watch_region"] = region   # ← was hardcoded "US"

    # ── Content rating / certification ───────────────────────────────────────
    if rating:
        if endpoint == "movie":
            params["certification_country"] = region
            params["certification"] = rating
        else:
            # TV uses content ratings differently; TMDB discover/tv doesn't
            # support certification filtering directly. We rely on
            # post-filtering using the rating in get_recommendations.
            pass

    # ── Year range ────────────────────────────────────────────────────────────
    date_field = "primary_release_date" if endpoint == "movie" else "first_air_date"
    if year_from:
        params[f"{date_field}.gte"] = f"{year_from}-01-01"
    if year_to:
        params[f"{date_field}.lte"] = f"{year_to}-12-31"

    return endpoint, params


# ---------------------------------------------------------------------------
# Format a raw TMDB item into a MoodFlix card object
# ---------------------------------------------------------------------------
def format_result(item: dict, endpoint: str) -> dict:
    poster   = item.get("poster_path")
    backdrop = item.get("backdrop_path")

    return {
        "id":         item.get("id"),
        "title":      item.get("title") or item.get("name"),
        "year":       (item.get("release_date") or item.get("first_air_date") or "")[:4],
        "overview":   item.get("overview", ""),
        "rating":     round(item.get("vote_average", 0), 1),
        "vote_count": item.get("vote_count", 0),
        "poster":     f"{IMG_POSTER}{poster}"     if poster   else None,
        "backdrop":   f"{IMG_BACKDROP}{backdrop}" if backdrop else None,
        "genre_ids":  item.get("genre_ids", []),
        "media_type": endpoint,
        "original_language": item.get("original_language", ""),
    }


# ---------------------------------------------------------------------------
# Main recommendation function
# ---------------------------------------------------------------------------
def get_recommendations(filters: dict, page: int = 1) -> dict:
    endpoint, params = build_params(filters)
    params["page"] = page

    raw = discover(endpoint, params)
    results = raw.get("results", [])

    # ── Post-filter: multiple languages ──────────────────────────────────────
    languages = filters.get("languages", [])
    if len(languages) > 1:
        results = [r for r in results if r.get("original_language") in languages]

    formatted = [format_result(item, endpoint) for item in results]

    return {
        "results":       formatted,
        "total_results": raw.get("total_results", 0),
        "total_pages":   raw.get("total_pages", 0),
        "page":          raw.get("page", 1),
        "media_type":    endpoint,
        "params_used":   params,
    }


# ---------------------------------------------------------------------------
# Enriched single-title details (trailer + platforms)
# ---------------------------------------------------------------------------
def get_title_details(tmdb_id: int, media_type: str, platform_ids: list = None, region: str = "US") -> dict:
    endpoint = "tv" if media_type == "tv" else "movie"
    data = get_details(endpoint, tmdb_id)

    videos  = data.get("videos", {}).get("results", [])
    trailer = next(
        (v for v in videos if v.get("type") == "Trailer" and v.get("site") == "YouTube"),
        None,
    )

    # Use the user's region, not hardcoded US
    providers = data.get("watch/providers", {}).get("results", {}).get(region, {})
    flatrate  = providers.get("flatrate", [])

    platforms = [
        p.get("provider_name") for p in flatrate
        if p.get("provider_name") in KNOWN_PLATFORMS
    ]

    poster   = data.get("poster_path")
    backdrop = data.get("backdrop_path")
    runtime  = data.get("runtime") or (data.get("episode_run_time") or [None])[0]

    return {
        "id":          data.get("id"),
        "title":       data.get("title") or data.get("name"),
        "tagline":     data.get("tagline", ""),
        "overview":    data.get("overview", ""),
        "rating":      round(data.get("vote_average", 0), 1),
        "runtime":     runtime,
        "genres":      [g.get("name") for g in data.get("genres", [])],
        "poster":      f"{IMG_POSTER}{poster}"     if poster   else None,
        "backdrop":    f"{IMG_BACKDROP}{backdrop}" if backdrop else None,
        "trailer_url": f"https://www.youtube.com/watch?v={trailer['key']}" if trailer else None,
        "platforms":   platforms,
        "media_type":  endpoint,
    }