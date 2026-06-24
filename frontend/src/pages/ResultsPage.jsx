import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { fetchRecommendations, fetchDetails } from "../services/api";

export default function ResultsPage({ setPage, filters }) {
  const [results, setResults]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [page, setPageNum]          = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [dismissed, setDismissed]   = useState([]);
  const [details, setDetails]       = useState({});

  useEffect(() => {
    if (!filters) return;
    setLoading(true);
    setError(null);
    fetchRecommendations(filters, page)
      .then((data) => {
        setResults((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
        setTotalPages(data.total_pages || 1);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters, page]);

  const visible = results.filter((m) => !dismissed.includes(m.id));

  const handleDismiss = (id) => setDismissed((d) => [...d, id]);
  const handleLoadMore = () => setPageNum((p) => p + 1);

  const handleExpand = async (movie) => {
    if (details[movie.id]) return;
    try {
      const d = await fetchDetails(m.media_type, m.id, filters.platforms || [], filters.region || "IN");
      setDetails((prev) => ({ ...prev, [movie.id]: d }));
    } catch (e) {
      console.error(e);
    }
  };

  // Lazily fetch trailer/platform details for visible cards — staggered
  useEffect(() => {
  let cancelled = false;

  const loadSequentially = async () => {
    for (const m of visible) {                    // ← removed .slice(0, 5)
      if (cancelled) break;
      if (details[m.id]) continue;
      try {
        const d = await fetchDetails(m.media_type, m.id, filters.platforms || [], filters.region || "IN");
        if (!cancelled) {
          setDetails((prev) => ({ ...prev, [m.id]: d }));
        }
      } catch (e) {
        console.error(e);
      }
      await new Promise((r) => setTimeout(r, 300));
    }
  };

  loadSequentially();
  return () => { cancelled = true; };
}, [visible.length]);

  if (!filters) {
    return (
      <div className="mf-results mf-page" style={{ textAlign: "center", paddingTop: "8rem" }}>
        <p style={{ color: "var(--text2)", marginBottom: "1.5rem" }}>
          No filters set yet.
        </p>
        <button className="btn-primary" onClick={() => setPage("filter")}>
          Set Filters →
        </button>
      </div>
    );
  }

  return (
    <div className="mf-results mf-page">
      <div className="mf-results-header">
        <h1 className="mf-results-title">
          Your <span style={{ color: "var(--gold)" }}>Matches</span>
        </h1>
        <p className="mf-results-sub">
          {loading && page === 1 ? "Searching..." : `${results.length} results found`}
        </p>
      </div>

      {error && (
        <div style={{
          background: "rgba(232,54,93,0.1)", border: "1px solid var(--crimson)",
          borderRadius: 12, padding: "1rem 1.25rem", marginBottom: "1.5rem",
          color: "var(--text2)", fontSize: "0.9rem",
        }}>
          ⚠️ {error} — check that your Flask server is running on port 5000.
        </div>
      )}

      {loading && page === 1 ? (
        Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="mf-card" style={{ marginBottom: "1.25rem" }}>
            <div className="mf-skel" style={{ width: 160, minHeight: 240 }} />
            <div style={{ flex: 1, padding: "1.5rem" }}>
              <div className="mf-skel" style={{ width: "55%", height: 26, marginBottom: 10 }} />
              <div className="mf-skel" style={{ width: "35%", height: 14, marginBottom: 18 }} />
              <div className="mf-skel" style={{ width: "100%", height: 12, marginBottom: 7 }} />
              <div className="mf-skel" style={{ width: "80%",  height: 12, marginBottom: 7 }} />
              <div className="mf-skel" style={{ width: "65%",  height: 12 }} />
            </div>
          </div>
        ))
      ) : visible.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--text2)" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🎬</div>
          <p style={{ marginBottom: "1.5rem" }}>
            {results.length === 0 ? "No matches for these filters." : "You've dismissed everything!"}
          </p>
          <button className="btn-primary" onClick={() => setPage("filter")}>
            ← Adjust Filters
          </button>
        </div>
      ) : (
        visible.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={{ ...movie, ...(details[movie.id] || {}) }}
            onDismiss={handleDismiss}
          />
        ))
      )}

      {!loading && page < totalPages && visible.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          <button className="btn-secondary" onClick={handleLoadMore}>
            Load More →
          </button>
        </div>
      )}

      {visible.length > 0 && (
        <div style={{ textAlign: "center", paddingTop: "2rem", paddingBottom: "2rem" }}>
          <button className="btn-ghost" onClick={() => setPage("filter")}>
            ← Adjust Filters
          </button>
        </div>
      )}
    </div>
  );
}