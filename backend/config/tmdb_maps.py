# ---------------------------------------------------------------------------
# Content type → TMDB endpoint + extra params
# ---------------------------------------------------------------------------
CONTENT_TYPE_MAP = {
    "movie":       {"endpoint": "movie", "extra": {}},
    "tv":          {"endpoint": "tv",    "extra": {}},
    "miniseries":  {"endpoint": "tv",    "extra": {}},
    "anime":       {"endpoint": "tv",    "extra": {"with_original_language": "ja", "with_genres": "16"}},
    "documentary": {"endpoint": "movie", "extra": {"with_genres": "99"}},
}

# ---------------------------------------------------------------------------
# US certification ladder for movies — "at most X" includes everything below
# ---------------------------------------------------------------------------
MOVIE_CERT_LADDER = ["G", "PG", "PG-13", "R", "NC-17"]

# US certification ladder for TV content ratings
TV_CERT_LADDER = ["TV-Y", "TV-Y7", "TV-G", "TV-PG", "TV-14", "TV-MA"]

# Map our simplified rating values to TV equivalents
RATING_TO_TV = {
    "G":     "TV-G",
    "PG":    "TV-PG",
    "PG-13": "TV-14",
    "R":     "TV-MA",
    "":      "",
}

# ---------------------------------------------------------------------------
# Image base URLs
# ---------------------------------------------------------------------------
IMG_POSTER   = "https://image.tmdb.org/t/p/w500"
IMG_BACKDROP = "https://image.tmdb.org/t/p/w1280"