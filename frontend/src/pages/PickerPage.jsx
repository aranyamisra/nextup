import { useState, useEffect, useRef } from "react";
import { fetchTrending, fetchDetails } from "../services/api";

// ─── INLINE STYLES ────────────────────────────────────────────────────────────
const injectPickStyles = () => {
  if (document.getElementById("pick-styles")) return;
  const s = document.createElement("style");
  s.id = "pick-styles";
  s.textContent = `
    .pick-page {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 5.5rem 1.5rem 4rem;
      position: relative;
      overflow: hidden;
    }

    /* BACKDROP BLUR BEHIND REVEALED POSTER */
    .pick-backdrop {
      position: fixed;
      inset: 0;
      background-size: cover;
      background-position: center;
      filter: blur(60px) brightness(0.18);
      transition: background-image 0.8s ease;
      z-index: 0;
      pointer-events: none;
    }

    /* CARD SCENE */
    .pick-scene {
      perspective: 1200px;
      width: 280px;
      height: 420px;
      margin: 2rem auto 2.5rem;
      position: relative;
      z-index: 1;
      cursor: pointer;
    }

    .pick-card {
      width: 100%;
      height: 100%;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.75s cubic-bezier(0.34, 1.1, 0.64, 1);
      border-radius: 20px;
    }

    .pick-card.flipped {
      transform: rotateY(180deg);
    }

    .pick-card-face {
      position: absolute;
      inset: 0;
      border-radius: 20px;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      overflow: hidden;
    }

    /* CARD BACK — the face-down side */
    .pick-card-back {
      background: linear-gradient(135deg, #0e1220 0%, #1a2040 50%, #0e1220 100%);
      border: 1px solid rgba(245,185,68,0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 1rem;
    }

    .pick-card-back-logo {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.4rem;
      letter-spacing: 4px;
      color: rgba(245,185,68,0.3);
    }

    .pick-card-back-pattern {
      position: absolute;
      inset: 0;
      background-image: repeating-linear-gradient(
        45deg,
        rgba(245,185,68,0.03) 0px,
        rgba(245,185,68,0.03) 1px,
        transparent 1px,
        transparent 12px
      );
      border-radius: 20px;
    }

    .pick-card-back-icon {
      font-size: 3rem;
      opacity: 0.15;
    }

    /* CARD FRONT — the revealed poster */
    .pick-card-front {
      transform: rotateY(180deg);
      box-shadow: 0 20px 60px rgba(0,0,0,0.7);
    }

    .pick-card-front img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .pick-card-front-overlay {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      background: linear-gradient(transparent, rgba(8,11,18,0.98));
      padding: 2.5rem 1.25rem 1.25rem;
    }

    .pick-card-front-title {
      font-family: 'DM Serif Display', serif;
      font-size: 1.1rem;
      color: #f0f2f7;
      line-height: 1.2;
      margin-bottom: 0.3rem;
    }

    .pick-card-front-meta {
      font-size: 0.72rem;
      color: #8b92a8;
    }

    /* SHIMMER ON BACK CARD */
    .pick-card-back-shimmer {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        105deg,
        transparent 40%,
        rgba(245,185,68,0.06) 50%,
        transparent 60%
      );
      background-size: 200% 100%;
      animation: shimmer 2.5s ease infinite;
      border-radius: 20px;
    }

    @keyframes shimmer {
      0%   { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    /* DEAL BUTTON */
    .pick-deal-btn {
      position: relative;
      background: linear-gradient(135deg, #f5b944, #e8a020);
      color: #080b12;
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.3rem;
      letter-spacing: 3px;
      border: none;
      border-radius: 50px;
      padding: 1rem 3rem;
      cursor: pointer;
      transition: all 0.2s;
      z-index: 2;
      box-shadow: 0 4px 24px rgba(245,185,68,0.3);
    }

    .pick-deal-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 32px rgba(245,185,68,0.4);
    }

    .pick-deal-btn:active {
      transform: translateY(-1px);
    }

    .pick-deal-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
    }

    /* DETAIL PANEL */
    .pick-detail {
      width: 100%;
      max-width: 560px;
      background: rgba(14,18,32,0.85);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 20px;
      padding: 1.75rem;
      backdrop-filter: blur(20px);
      z-index: 2;
      position: relative;
      animation: slideup 0.5s cubic-bezier(0.34,1.1,0.64,1);
    }

    @keyframes slideup {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: none; }
    }

    .pick-detail-title {
      font-family: 'DM Serif Display', serif;
      font-size: 1.5rem;
      color: #f0f2f7;
      margin-bottom: 0.5rem;
      line-height: 1.2;
    }

    .pick-detail-meta {
      display: flex;
      gap: 0.6rem;
      align-items: center;
      flex-wrap: wrap;
      margin-bottom: 0.85rem;
    }

    .pick-detail-overview {
      font-size: 0.87rem;
      color: #8b92a8;
      line-height: 1.65;
      margin-bottom: 1.1rem;
    }

    .pick-detail-actions {
      display: flex;
      gap: 0.65rem;
      flex-wrap: wrap;
    }

    /* SAVED STACK */
    .pick-saved {
      width: 100%;
      max-width: 560px;
      z-index: 2;
      position: relative;
      margin-top: 2rem;
    }

    .pick-saved-title {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #4a5168;
      margin-bottom: 0.75rem;
    }

    .pick-saved-item {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px;
      padding: 0.65rem 0.85rem;
      margin-bottom: 0.5rem;
      transition: border-color 0.15s;
    }

    .pick-saved-item:hover {
      border-color: rgba(255,255,255,0.12);
    }

    .pick-saved-poster {
      width: 36px;
      height: 54px;
      border-radius: 6px;
      object-fit: cover;
      flex-shrink: 0;
    }

    .pick-saved-name {
      font-size: 0.85rem;
      font-weight: 600;
      color: #f0f2f7;
      flex: 1;
    }

    .pick-saved-year {
      font-size: 0.75rem;
      color: #4a5168;
    }

    .pick-saved-remove {
      background: none;
      border: none;
      color: #4a5168;
      cursor: pointer;
      font-size: 1rem;
      padding: 0.25rem;
      transition: color 0.15s;
      line-height: 1;
    }

    .pick-saved-remove:hover { color: #e8365d; }

    /* LOADING PULSE ON CARD */
    .pick-card.loading .pick-card-back {
      animation: pulse 1s ease infinite alternate;
    }

    @keyframes pulse {
      from { border-color: rgba(245,185,68,0.1); }
      to   { border-color: rgba(245,185,68,0.4); }
    }

    /* FLOATING PARTICLES */
    .pick-particle {
      position: fixed;
      pointer-events: none;
      border-radius: 50%;
      animation: float linear infinite;
      z-index: 0;
    }

    @keyframes float {
      0%   { transform: translateY(100vh) scale(0); opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 1; }
      100% { transform: translateY(-10vh) scale(1); opacity: 0; }
    }

    @media (max-width: 640px) {
      .pick-scene { width: 240px; height: 360px; }
    }
  `;
  document.head.appendChild(s);
};

// ─── PARTICLES ────────────────────────────────────────────────────────────────
function Particles({ active }) {
  if (!active) return null;
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left:  `${Math.random() * 100}%`,
    size:  `${4 + Math.random() * 6}px`,
    delay: `${Math.random() * 1.5}s`,
    dur:   `${2 + Math.random() * 2}s`,
    color: i % 3 === 0 ? "#f5b944" : i % 3 === 1 ? "#e8365d" : "#2dd4bf",
  }));

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="pick-particle"
          style={{
            left:            p.left,
            bottom:          "-10px",
            width:           p.size,
            height:          p.size,
            background:      p.color,
            animationDuration:  p.dur,
            animationDelay:     p.delay,
          }}
        />
      ))}
    </>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function PickPage({ setPage }) {
  useEffect(() => { injectPickStyles(); }, []);

  const [pool, setPool]           = useState([]);
  const [loadingPool, setLoadingPool] = useState(true);
  const [current, setCurrent]     = useState(null);
  const [details, setDetails]     = useState(null);
  const [flipped, setFlipped]     = useState(false);
  const [dealing, setDealing]     = useState(false);
  const [saved, setSaved]         = useState([]);
  const [showParticles, setShowParticles] = useState(false);
  const usedIds = useRef(new Set());

  // Load trending pool on mount
  useEffect(() => {
    fetchTrending()
      .then((d) => setPool(d.results || []))
      .catch(console.error)
      .finally(() => setLoadingPool(false));
  }, []);

  const pickRandom = () => {
    const unused = pool.filter((m) => !usedIds.current.has(m.id));
    // Reset if we've seen everything
    if (unused.length === 0) {
      usedIds.current.clear();
      return pool[Math.floor(Math.random() * pool.length)];
    }
    return unused[Math.floor(Math.random() * unused.length)];
  };

  const handleDeal = async () => {
    if (dealing || loadingPool) return;
    setDealing(true);
    setFlipped(false);
    setDetails(null);
    setCurrent(null);
    setShowParticles(false);

    // Brief pause to show unflipped card
    await new Promise((r) => setTimeout(r, 350));

    const pick = pickRandom();
    usedIds.current.add(pick.id);
    setCurrent(pick);

    // Flip the card
    await new Promise((r) => setTimeout(r, 100));
    setFlipped(true);

    // Fetch enriched details after flip starts
    try {
      const d = await fetchDetails(pick.media_type || "movie", pick.id, [], "IN");
      setDetails(d);
    } catch (e) {
      console.error(e);
    }

    setDealing(false);
    setShowParticles(true);
    setTimeout(() => setShowParticles(false), 3000);
  };

  const handleSave = () => {
    if (!current) return;
    if (saved.find((s) => s.id === current.id)) return;
    setSaved((prev) => [...prev, { ...current, ...(details || {}) }]);
  };

  const handleRemoveSaved = (id) => setSaved((prev) => prev.filter((s) => s.id !== id));

  const isSaved = current && saved.find((s) => s.id === current.id);

  const displayTitle   = details?.title   || current?.title   || "";
  const displayYear    = details?.year    || current?.year    || "";
  const displayRating  = details?.rating  || current?.rating  || "";
  const displayRuntime = details?.runtime;
  const displayOverview = details?.overview || current?.overview || "";
  const displayGenres  = details?.genres  || [];
  const displayPoster  = details?.poster  || current?.poster  || null;
  const displayTrailer = details?.trailer_url || null;
  const displayPlatforms = details?.platforms || [];

  return (
    <div className="pick-page mf-page">

      {/* DYNAMIC BACKDROP */}
      <div
        className="pick-backdrop"
        style={displayPoster ? { backgroundImage: `url(${displayPoster})` } : {}}
      />

      <Particles active={showParticles} />

      {/* HEADER */}
      <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
        <p style={{
          fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "var(--gold)",
          marginBottom: "0.5rem",
        }}>
          ✦ Feeling indecisive?
        </p>
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          letterSpacing: "3px", marginBottom: "0.5rem",
          lineHeight: 1,
        }}>
          Let fate decide
        </h1>
        <p style={{ fontSize: "0.9rem", color: "var(--text2)", maxWidth: 400, margin: "0 auto" }}>
          {!flipped
            ? "Hit deal and we'll pick something from this week's trending titles."
            : "Here's what the universe picked for you tonight."
          }
        </p>
      </div>

      {/* CARD */}
      <div
        className={`pick-scene`}
        onClick={!flipped && !dealing ? handleDeal : undefined}
        style={{ cursor: !flipped && !dealing ? "pointer" : "default" }}
      >
        <div className={`pick-card${flipped ? " flipped" : ""}${dealing && !flipped ? " loading" : ""}`}>

          {/* BACK FACE */}
          <div className="pick-card-face pick-card-back">
            <div className="pick-card-back-pattern" />
            <div className="pick-card-back-shimmer" />
            <span className="pick-card-back-icon">🎬</span>
            <span className="pick-card-back-logo">NEXTUP</span>
            {!flipped && !dealing && (
              <span style={{ fontSize: "0.72rem", color: "rgba(245,185,68,0.4)", letterSpacing: "0.1em", marginTop: "0.5rem" }}>
                TAP TO DEAL
              </span>
            )}
            {dealing && !flipped && (
              <span style={{ fontSize: "0.72rem", color: "rgba(245,185,68,0.4)", letterSpacing: "0.1em", marginTop: "0.5rem" }}>
                DEALING...
              </span>
            )}
          </div>

          {/* FRONT FACE */}
          <div className="pick-card-face pick-card-front">
            {displayPoster ? (
              <img src={displayPoster} alt={displayTitle} />
            ) : (
              <div style={{
                width: "100%", height: "100%",
                background: "var(--bg2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "3rem",
              }}>🎬</div>
            )}
            <div className="pick-card-front-overlay">
              <div className="pick-card-front-title">{displayTitle}</div>
              <div className="pick-card-front-meta">
                {displayYear}{displayRating ? ` · ★ ${displayRating}` : ""}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DEAL BUTTON */}
      <button
        className="pick-deal-btn"
        onClick={handleDeal}
        disabled={dealing || loadingPool}
        style={{ zIndex: 2 }}
      >
        {loadingPool ? "LOADING..." : dealing ? "DEALING..." : flipped ? "DEAL AGAIN" : "DEAL"}
      </button>

      {/* DETAIL PANEL */}
      {flipped && current && (
        <div className="pick-detail" style={{ marginTop: "2rem" }}>

          {/* Genres */}
          {displayGenres.length > 0 && (
            <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
              {displayGenres.map((g) => (
                <span key={g} className="mf-badge">{g}</span>
              ))}
            </div>
          )}

          <div className="pick-detail-title">{displayTitle}</div>

          <div className="pick-detail-meta">
            {displayYear    && <span style={{ fontSize: "0.78rem", color: "var(--text2)" }}>{displayYear}</span>}
            {displayRating  && <><span style={{ color: "var(--text3)" }}>·</span><span style={{ color: "var(--gold)", fontWeight: 700, fontSize: "0.82rem" }}>★ {displayRating}</span></>}
            {displayRuntime && <><span style={{ color: "var(--text3)" }}>·</span><span style={{ fontSize: "0.78rem", color: "var(--text2)" }}>{displayRuntime} min</span></>}
          </div>

          {displayOverview && (
            <p className="pick-detail-overview">{displayOverview}</p>
          )}

          {/* Platforms */}
          {displayPlatforms.length > 0 ? (
            <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              {displayPlatforms.map((p) => (
                <span key={p} className="mf-badge mf-badge-plat">{p}</span>
              ))}
            </div>
          ) : details && (
            <p style={{ fontSize: "0.78rem", color: "var(--text3)", marginBottom: "1rem" }}>
              Not available on major streaming platforms in your region.
            </p>
          )}

          <div className="pick-detail-actions">
            {displayTrailer ? (
              <a href={displayTrailer} target="_blank" rel="noreferrer">
                <button className="btn-primary" style={{ padding: "0.65rem 1.5rem", fontSize: "0.85rem" }}>
                  ▶ Watch Trailer
                </button>
              </a>
            ) : (
              <button className="btn-primary" style={{ padding: "0.65rem 1.5rem", fontSize: "0.85rem", opacity: 0.4 }} disabled>
                ▶ No Trailer
              </button>
            )}
            <button
              className="btn-ghost"
              onClick={handleSave}
              style={{ color: isSaved ? "var(--gold)" : undefined, borderColor: isSaved ? "var(--gold)" : undefined }}
            >
              {isSaved ? "✓ Saved" : "+ Save"}
            </button>
            <button className="btn-ghost" onClick={() => setPage("filter")}>
              Use Filters Instead
            </button>
          </div>
        </div>
      )}

      {/* SAVED LIST */}
      {saved.length > 0 && (
        <div className="pick-saved">
          <div className="pick-saved-title">✦ Saved for later — {saved.length}</div>
          {saved.map((item) => (
            <div key={item.id} className="pick-saved-item">
              {item.poster
                ? <img src={item.poster} alt={item.title} className="pick-saved-poster" />
                : <div style={{ width: 36, height: 54, background: "var(--surface)", borderRadius: 6, flexShrink: 0 }} />
              }
              <div className="pick-saved-name">{item.title}</div>
              <div className="pick-saved-year">{item.year}</div>
              <button className="pick-saved-remove" onClick={() => handleRemoveSaved(item.id)}>✕</button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}