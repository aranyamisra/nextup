import { useState, useEffect } from "react";
import { fetchTrending } from "../services/api";

const STATS = [
  { num: "10,00,000+", label: "Titles catalogued" },
  { num: "8",       label: "Streaming platforms" },
  { num: "12+",     label: "Languages supported" },
];

export default function HomePage({ setPage }) {
  const [trending, setTrending]         = useState([]);
  const [loadingTrending, setLoading]   = useState(true);

  useEffect(() => {
    fetchTrending()
      .then((d) => setTrending(d.results || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mf-page">
      <div className="mf-orb mf-orb-1" />
      <div className="mf-orb mf-orb-2" />

      {/* HERO */}
      <section className="mf-hero" style={{ position: "relative", zIndex: 1 }}>
        <p className="mf-hero-tag">✦ YOUR PERSONAL STREAMING GUIDE</p>
        <h1 className="mf-hero-title">
          STOP <br />
          <span className="g">SCROLLING.</span><br />
          START 
          <span className="r"> WATCHING.</span>
        </h1>
        <p className="mf-hero-sub">
          Skip the endless scrolling and get straight to the good stuff. 
          Select your genre, platform, language, and rating, and we'll search 
          TMDB's catalogue to find titles that fit exactly what you're in the mood for tonight.
        </p>
        <div className="mf-hero-actions">
          <button className="btn-primary" onClick={() => setPage("filter")}>
            Find My Next Watch →
          </button>
        </div>
      </section>

      {/* TRENDING */}
      <div className="mf-section" style={{ position: "relative", zIndex: 1, paddingTop: 0 }}>
        <p className="mf-section-eyebrow">✦ Trending this week</p>
        <h2 className="mf-section-title">What everyone is watching</h2>
        <div className="mf-scroll">
          {loadingTrending
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} style={{ flex: "0 0 150px" }}>
                  <div className="mf-skel" style={{ width: 150, height: 225, borderRadius: 12 }} />
                </div>
              ))
            : trending.map((m) => (
                <div key={m.id} className="mf-scroll-card">
                  {m.poster
                    ? <img src={m.poster} alt={m.title} loading="lazy" />
                    : <div style={{ width: "100%", height: 225, background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center" }}>🎬</div>
                  }
                  <div className="mf-scroll-card-info">
                    <div className="mf-scroll-card-title">{m.title}</div>
                    <div className="mf-scroll-card-meta">★ {m.rating} · {m.year}</div>
                  </div>
                </div>
              ))
          }
        </div>
      </div>

      {/* STATS */}
      <div className="mf-section" style={{ position: "relative", zIndex: 1, paddingTop: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
          {STATS.map((s) => (
            <div key={s.label} style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: "16px", padding: "1.5rem",
            }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.5rem",
                color: "var(--gold)", letterSpacing: "2px",
              }}>
                {s.num}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--text2)", marginTop: "0.25rem" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}