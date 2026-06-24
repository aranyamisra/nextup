// ─── GENRES ──────────────────────────────────────────────────────────────────
export const MOVIE_GENRES = [
  { id: 28,    label: "Action" },
  { id: 12,    label: "Adventure" },
  { id: 16,    label: "Animation" },
  { id: 35,    label: "Comedy" },
  { id: 80,    label: "Crime" },
  { id: 99,    label: "Documentary" },
  { id: 18,    label: "Drama" },
  { id: 10751, label: "Family" },
  { id: 14,    label: "Fantasy" },
  { id: 36,    label: "History" },
  { id: 27,    label: "Horror" },
  { id: 9648,  label: "Mystery" },
  { id: 10402, label: "Music" },
  { id: 10749, label: "Romance" },
  { id: 878,   label: "Sci-Fi" },
  { id: 53,    label: "Thriller" },
  { id: 10752, label: "War" },
  { id: 37,    label: "Western" },
];

export const TV_GENRES = [
  { id: 10759, label: "Action & Adventure" },
  { id: 16,    label: "Animation" },
  { id: 35,    label: "Comedy" },
  { id: 80,    label: "Crime" },
  { id: 99,    label: "Documentary" },
  { id: 18,    label: "Drama" },
  { id: 10751, label: "Family" },
  { id: 10762, label: "Kids" },
  { id: 9648,  label: "Mystery" },
  { id: 10763, label: "News" },
  { id: 10764, label: "Reality" },
  { id: 10765, label: "Sci-Fi & Fantasy" },
  { id: 10766, label: "Soap" },
  { id: 10767, label: "Talk" },
  { id: 10768, label: "War & Politics" },
  { id: 37,    label: "Western" },
];

// ─── CONTENT TYPES ────────────────────────────────────────────────────────────
export const CONTENT_TYPES = [
  { value: "movie",       label: "Movie",         emoji: "🎬" },
  { value: "tv",          label: "TV Series",     emoji: "📺" },
  { value: "miniseries",  label: "Mini Series",   emoji: "🎞️" },
  { value: "anime",       label: "Anime",         emoji: "🌸" },
  { value: "documentary", label: "Documentary",   emoji: "🌍" },
];

// ─── DURATION OPTIONS (movies: minutes, TV: episodes) ─────────────────────────
export const MOVIE_DURATIONS = [
  { label: "Under 90 min",  min: null, max: 89  },
  { label: "90 – 120 min",  min: 90,   max: 120 },
  { label: "2 – 3 hours",   min: 120,  max: 180 },
  { label: "Over 3 hours",  min: 180,  max: null },
];

export const TV_DURATIONS = [
  { label: "1 – 6 eps",     min: 1,  max: 6   },
  { label: "7 – 13 eps",    min: 7,  max: 13  },
  { label: "14 – 30 eps",   min: 14, max: 30  },
  { label: "30+ eps",       min: 30, max: null },
];

// ─── LANGUAGES ────────────────────────────────────────────────────────────────
export const LANGUAGES = [
  { code: "en", label: "English",  flag: "🇬🇧" },
  { code: "hi", label: "Hindi",    flag: "🇮🇳" },
  { code: "ko", label: "Korean",   flag: "🇰🇷" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "es", label: "Spanish",  flag: "🇪🇸" },
  { code: "fr", label: "French",   flag: "🇫🇷" },
  { code: "ta", label: "Tamil",    flag: "🎬" },
  { code: "te", label: "Telugu",   flag: "🎬" },
  { code: "de", label: "German",   flag: "🇩🇪" },
  { code: "it", label: "Italian",  flag: "🇮🇹" },
  { code: "pt", label: "Portuguese",flag: "🇧🇷" },
  { code: "zh", label: "Chinese",  flag: "🇨🇳" },
];

// Add to filterOptions.js

export const REGIONS = [
  { code: "US", label: "United States", flag: "🇺🇸" },
  { code: "IN", label: "India",         flag: "🇮🇳" },
  { code: "GB", label: "United Kingdom",flag: "🇬🇧" },
  { code: "CA", label: "Canada",        flag: "🇨🇦" },
  { code: "AU", label: "Australia",     flag: "🇦🇺" },
  { code: "DE", label: "Germany",       flag: "🇩🇪" },
  { code: "FR", label: "France",        flag: "🇫🇷" },
  { code: "JP", label: "Japan",         flag: "🇯🇵" },
  { code: "KR", label: "South Korea",   flag: "🇰🇷" },
  { code: "BR", label: "Brazil",        flag: "🇧🇷" },
];

// Platforms per region — only show platforms that actually operate there
export const PLATFORMS_BY_REGION = {
  US: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 1899, label: "Max" },
    { id: 15,   label: "Hulu" },
    { id: 531,  label: "Paramount+" },
    { id: 386,  label: "Peacock" },
    { id: 11,   label: "Mubi" },
    { id: 99,   label: "Shudder" },
    { id: 73,   label: "Tubi" },
  ],
  IN: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+ Hotstar" },
    { id: 350,  label: "Apple TV+" },
    { id: 220,  label: "JioCinema" },
    { id: 232,  label: "Zee5" },
    { id: 237,  label: "SonyLIV" },
  ],
  GB: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 29,   label: "Sky Go" },
    { id: 38,   label: "BBC iPlayer" },
    { id: 11,   label: "Mubi" },
    { id: 39,   label: "Now TV" },
  ],
  CA: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 230,  label: "Crave" },
    { id: 531,  label: "Paramount+" },
    { id: 11,   label: "Mubi" },
  ],
  AU: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 531,  label: "Paramount+" },
    { id: 38,   label: "Stan" },
    { id: 11,   label: "Mubi" },
  ],
  DE: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 1899, label: "Max" },
    { id: 11,   label: "Mubi" },
  ],
  FR: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 56,   label: "Canal+" },
    { id: 11,   label: "Mubi" },
  ],
  JP: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 32,   label: "U-NEXT" },
    { id: 11,   label: "Mubi" },
  ],
  KR: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 356,  label: "Wavve" },
    { id: 525,  label: "Watcha" },
  ],
  BR: [
    { id: 8,    label: "Netflix" },
    { id: 9,    label: "Prime Video" },
    { id: 337,  label: "Disney+" },
    { id: 350,  label: "Apple TV+" },
    { id: 531,  label: "Paramount+" },
    { id: 11,   label: "Mubi" },
  ],
};

// ─── CONTENT RATINGS ─────────────────────────────────────────────────────────
export const CONTENT_RATINGS = [
  { value: "G",     label: "G",     desc: "All ages" },
  { value: "PG",    label: "PG",    desc: "Parental guidance" },
  { value: "PG-13", label: "PG-13", desc: "13 and older" },
  { value: "R",     label: "R",     desc: "17 and older" },
  { value: "NC-17", label: "NC-17", desc: "Adults only" },
  { value: "",      label: "Any",   desc: "No restriction" },
];

// ─── YEAR RANGE ───────────────────────────────────────────────────────────────
export const YEAR_MIN = 1950;
export const YEAR_MAX = new Date().getFullYear();