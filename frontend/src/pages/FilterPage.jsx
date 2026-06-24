import { useState } from "react";
import {
  MOVIE_GENRES, TV_GENRES, CONTENT_TYPES,
  MOVIE_DURATIONS, TV_DURATIONS,
  LANGUAGES, PLATFORMS_BY_REGION, CONTENT_RATINGS,
  REGIONS, YEAR_MIN, YEAR_MAX,
} from "../data/filterOptions";

const INITIAL = {
  region:      "IN",   // ← new, defaults to IN
  contentType: "",
  genres:      [],
  duration:    null,
  languages:   [],
  platforms:   [],
  rating:      "",
  yearFrom:    YEAR_MIN,
  yearTo:      YEAR_MAX,
};

// ─── SECTION WRAPPER ─────────────────────────────────────────────────────────
function Section({ number, label, hint, badge, children }) {
  return (
    <div style={{
      marginBottom: "2.5rem",
      paddingBottom: "2.5rem",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem", marginBottom: "1rem" }}>
        <span style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "0.85rem", color: "var(--text3)",
          letterSpacing: "1px", minWidth: "1.2rem",
        }}>
          {number}
        </span>
        <span style={{
          fontSize: "0.72rem", fontWeight: 700,
          letterSpacing: "0.14em", textTransform: "uppercase",
          color: "var(--gold)",
        }}>
          {label}
        </span>
        {hint && (
          <span style={{ fontSize: "0.7rem", color: "var(--text3)", marginLeft: "auto" }}>
            {hint}
          </span>
        )}
        {badge > 0 && (
          <span style={{
            background: "var(--gold)", color: "#080b12",
            fontSize: "0.65rem", fontWeight: 800,
            padding: "0.1rem 0.45rem", borderRadius: "50px",
            marginLeft: hint ? "0" : "auto",
          }}>
            {badge}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

// ─── CONTENT TYPE CARD ────────────────────────────────────────────────────────
function TypeCard({ type, active, onClick }) {
  return (
    <div onClick={onClick} style={{
      background:    active ? "rgba(245,185,68,0.1)" : "var(--surface)",
      border:        `1px solid ${active ? "var(--gold)" : "var(--border)"}`,
      borderRadius:  "14px",
      padding:       "1rem 0.85rem",
      cursor:        "pointer",
      transition:    "all 0.15s",
      textAlign:     "center",
      display:       "flex",
      flexDirection: "column",
      alignItems:    "center",
      gap:           "0.4rem",
      position:      "relative",
    }}>
      {active && (
        <span style={{
          position: "absolute", top: "0.45rem", right: "0.6rem",
          color: "var(--gold)", fontSize: "0.7rem", fontWeight: 700,
        }}>✓</span>
      )}
      <span style={{ fontSize: "1.4rem" }}>{type.emoji}</span>
      <span style={{
        fontSize: "0.8rem", fontWeight: 600,
        color: active ? "var(--gold)" : "var(--text)",
      }}>
        {type.label}
      </span>
    </div>
  );
}

// ─── GENRE CHIP ───────────────────────────────────────────────────────────────
function Chip({ label, active, onClick, variant }) {
  const isPlat = variant === "platform";
  return (
    <div onClick={onClick} style={{
      padding:       "0.42rem 0.9rem",
      borderRadius:  "50px",
      border:        `1px solid ${active ? (isPlat ? "var(--teal)" : "var(--gold)") : "var(--border)"}`,
      background:    active ? (isPlat ? "rgba(45,212,191,0.08)" : "rgba(245,185,68,0.1)") : "var(--surface)",
      fontSize:      "0.82rem",
      fontWeight:    active ? 600 : 500,
      color:         active ? (isPlat ? "var(--teal)" : "var(--gold)") : "var(--text2)",
      cursor:        "pointer",
      transition:    "all 0.15s",
      userSelect:    "none",
      whiteSpace:    "nowrap",
    }}>
      {label}
    </div>
  );
}

// ─── RATING CARD ──────────────────────────────────────────────────────────────
function RatingCard({ r, active, onClick }) {
  return (
    <div onClick={onClick} style={{
      background:   active ? "rgba(245,185,68,0.1)" : "var(--surface)",
      border:       `1px solid ${active ? "var(--gold)" : "var(--border)"}`,
      borderRadius: "12px",
      padding:      "0.75rem 1.1rem",
      cursor:       "pointer",
      transition:   "all 0.15s",
      display:      "flex",
      alignItems:   "center",
      gap:          "0.75rem",
    }}>
      <span style={{
        fontFamily:   "'Bebas Neue', sans-serif",
        fontSize:     "1.1rem",
        color:        active ? "var(--gold)" : "var(--text)",
        letterSpacing:"1px",
        minWidth:     "2.5rem",
      }}>
        {r.label}
      </span>
      <span style={{ fontSize: "0.78rem", color: "var(--text2)" }}>{r.desc}</span>
      {active && <span style={{ marginLeft: "auto", color: "var(--gold)", fontSize: "0.75rem", fontWeight: 700 }}>✓</span>}
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function FilterPage({ setPage, setFilters }) {
  const [f, setF] = useState(INITIAL);

  const set = (key, val) => setF((prev) => ({ ...prev, [key]: val }));
  const toggleArr = (key, val) =>
    setF((prev) => ({
      ...prev,
      [key]: prev[key].includes(val)
        ? prev[key].filter((v) => v !== val)
        : [...prev[key], val],
    }));

  const handleContentType = (val) => {
    setF((prev) => ({
      ...prev,
      contentType: prev.contentType === val ? "" : val,
      genres:      [],
      duration:    null,
    }));
  };

  const isTV       = ["tv", "miniseries", "anime"].includes(f.contentType);
  const genreList  = isTV ? TV_GENRES : MOVIE_GENRES;
  const durList    = isTV ? TV_DURATIONS : MOVIE_DURATIONS;
  const canSubmit  = f.contentType !== "";

  const handleSubmit = () => {
    if (!canSubmit) return;
    setFilters(f);
    setPage("results");
  };

  // Derive platform list from selected region
  const platformList = PLATFORMS_BY_REGION[f.region] || PLATFORMS_BY_REGION["US"];

  // When region changes, clear any selected platforms that don't exist in new region
  const handleRegionChange = (code) => {
    const newPlatforms = PLATFORMS_BY_REGION[code] || [];
    const validIds = newPlatforms.map((p) => p.id);
    setF((prev) => ({
      ...prev,
      region:    code,
      platforms: prev.platforms.filter((id) => validIds.includes(id)),
    }));
  };

  return (
    <div style={{ padding: "5.5rem 2rem 7rem", maxWidth: 860, margin: "0 auto" }} className="mf-page">

      {/* HEADER */}
      <div style={{ marginBottom: "3rem" }}>
        <p style={{
          fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "var(--gold)",
          marginBottom: "0.6rem", display: "flex", alignItems: "center", gap: "0.5rem",
        }}>
          <span style={{ width: 22, height: 1, background: "var(--gold)", display: "inline-block" }} />
          Set your filters
        </p>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          letterSpacing: "2px", marginBottom: "0.4rem",
        }}>
          What are you looking for?
        </h1>
        <p style={{ fontSize: "0.95rem", color: "var(--text2)" }}>
          Every filter is optional except content type. Leave anything blank to keep it wide open.
        </p>
      </div>

      {/* 0. REGION */}
      <Section number="00" label="Your region" hint="Sets available platforms">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {REGIONS.map((r) => (
            <Chip
              key={r.code}
              label={`${r.flag} ${r.label}`}
              active={f.region === r.code}
              onClick={() => handleRegionChange(r.code)}
            />
          ))}
        </div>
      </Section>

      {/* 1. CONTENT TYPE */}
      <Section number="01" label="Type of content" hint="Required to continue">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
          gap: "0.65rem",
        }}>
          {CONTENT_TYPES.map((t) => (
            <TypeCard
              key={t.value}
              type={t}
              active={f.contentType === t.value}
              onClick={() => handleContentType(t.value)}
            />
          ))}
        </div>
      </Section>

      {/* 2. GENRE */}
      <Section
        number="02" label="Genre" hint="Pick one or more"
        badge={f.genres.length}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {genreList.map((g) => (
            <Chip
              key={g.id}
              label={g.label}
              active={f.genres.includes(g.id)}
              onClick={() => toggleArr("genres", g.id)}
            />
          ))}
        </div>
      </Section>

      {/* 3. DURATION */}
      <Section number="03" label={isTV ? "Number of episodes" : "Duration"} hint="Optional">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {durList.map((d, i) => (
            <Chip
              key={i}
              label={d.label}
              active={f.duration?.label === d.label}
              onClick={() => set("duration", f.duration?.label === d.label ? null : d)}
            />
          ))}
        </div>
      </Section>

      {/* 4. YEAR RANGE */}
      <Section number="04" label="Release year" hint="Optional">
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <input
              type="number"
              className="mf-year-input"
              value={f.yearFrom}
              onChange={(e) => set("yearFrom", e.target.value === "" ? "" : +e.target.value)}
              onBlur={(e) => {
                const val = +e.target.value || YEAR_MIN;
                set("yearFrom", Math.max(YEAR_MIN, Math.min(val, f.yearTo)));
              }}
            />
            <span style={{ color: "var(--text3)", fontSize: "0.85rem" }}>to</span>
            <input
              type="number"
              className="mf-year-input"
              value={f.yearTo}
              onChange={(e) => set("yearTo", e.target.value === "" ? "" : +e.target.value)}
              onBlur={(e) => {
                const val = +e.target.value || YEAR_MAX;
                set("yearTo", Math.min(YEAR_MAX, Math.max(val, f.yearFrom)));
              }}
            />
            <span style={{ fontSize: "0.8rem", color: "var(--text3)", marginLeft: "0.25rem" }}>
              {f.yearTo - f.yearFrom} year range
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <input type="range" className="mf-range-slider" min={YEAR_MIN} max={YEAR_MAX}
              value={f.yearFrom}
              onChange={(e) => set("yearFrom", Math.min(+e.target.value, f.yearTo - 1))}
            />
            <input type="range" className="mf-range-slider" min={YEAR_MIN} max={YEAR_MAX}
              value={f.yearTo}
              onChange={(e) => set("yearTo", Math.max(+e.target.value, f.yearFrom + 1))}
            />
          </div>
        </div>
      </Section>

      {/* 5. LANGUAGE */}
      <Section
        number="05" label="Original language" hint="Pick one or more"
        badge={f.languages.length}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {LANGUAGES.map((l) => (
            <Chip
              key={l.code}
              label={`${l.flag} ${l.label}`}
              active={f.languages.includes(l.code)}
              onClick={() => toggleArr("languages", l.code)}
            />
          ))}
        </div>
      </Section>

      {/* 6. PLATFORM */}
      <Section number="06" label="Streaming platform" hint="Pick one or more" badge={f.platforms.length}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {platformList.map((p) => (       // ← was PLATFORMS, now platformList
            <Chip
              key={p.id}
              label={p.label}
              active={f.platforms.includes(p.id)}
              onClick={() => toggleArr("platforms", p.id)}
              variant="platform"
            />
          ))}
        </div>
      </Section>

      {/* 7. CONTENT RATING */}
      <Section number="07" label="Content rating" hint="Optional">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "0.6rem",
        }}>
          {CONTENT_RATINGS.map((r) => (
            <RatingCard
              key={r.value}
              r={r}
              active={f.rating === r.value}
              onClick={() => set("rating", f.rating === r.value ? "" : r.value)}
            />
          ))}
        </div>
      </Section>

      {/* STICKY SUBMIT BAR */}
      <div style={{
        position:       "fixed",
        bottom:         0, left: 0, right: 0,
        background:     "rgba(8,11,18,0.92)",
        backdropFilter: "blur(16px)",
        borderTop:      "1px solid var(--border)",
        padding:        "1rem 2rem",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        zIndex:         50,
        gap:            "1rem",
      }}>
        <div style={{ fontSize: "0.82rem", color: "var(--text2)" }}>
          {!canSubmit
            ? <span style={{ color: "var(--text3)" }}>Select a content type to continue</span>
            : (
              <span>
                {[
                  f.contentType && `${CONTENT_TYPES.find(t => t.value === f.contentType)?.label}`,
                  f.genres.length  && `${f.genres.length} genre${f.genres.length > 1 ? "s" : ""}`,
                  f.languages.length && `${f.languages.length} language${f.languages.length > 1 ? "s" : ""}`,
                  f.platforms.length && `${f.platforms.length} platform${f.platforms.length > 1 ? "s" : ""}`,
                  f.rating && f.rating,
                ].filter(Boolean).join(" · ")}
              </span>
            )
          }
        </div>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <button className="btn-ghost" onClick={() => setF(INITIAL)}>
            Reset
          </button>
          <button className="btn-primary" onClick={handleSubmit} disabled={!canSubmit}>
            Find Matches →
          </button>
        </div>
      </div>

    </div>
  );
}