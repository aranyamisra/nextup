export default function MovieCard({ movie, onDismiss }) {
  const genres    = movie.genres    || [];
  const platforms = movie.platforms || [];

  return (
    <div className="mf-card">
      <div className="mf-card-poster">
        {movie.poster
          ? <img src={movie.poster} alt={movie.title} loading="lazy" />
          : <div className="mf-card-poster-empty">🎬</div>
        }
      </div>

      <div className="mf-card-body">
        <div className="mf-card-title">{movie.title}</div>

        <div className="mf-card-meta">
          {movie.year     && <span className="mf-card-year">{movie.year}</span>}
          {movie.rating   && <><span className="mf-card-year">·</span><span className="mf-card-rating">★ {movie.rating}</span></>}
          {movie.runtime  && <><span className="mf-card-year">·</span><span className="mf-card-runtime">{movie.runtime} min</span></>}
        </div>

        {genres.length > 0 && (
          <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
            {genres.map((g) => <span key={g} className="mf-badge">{g}</span>)}
          </div>
        )}

        <p className="mf-card-overview">{movie.overview}</p>

        {platforms.length > 0 && (
          <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
            {platforms.map((p) => <span key={p} className="mf-badge mf-badge-plat">{p}</span>)}
          </div>
        )}

        <div className="mf-card-actions">
          {movie.trailer_url
            ? (
              <a href={movie.trailer_url} target="_blank" rel="noreferrer">
                <button className="btn-primary" style={{ padding: "0.6rem 1.35rem", fontSize: "0.82rem" }}>
                  ▶ Trailer
                </button>
              </a>
            ) : (
              <button className="btn-primary" style={{ padding: "0.6rem 1.35rem", fontSize: "0.82rem", opacity: 0.45 }} disabled>
                ▶ No Trailer
              </button>
            )
          }
          <button className="btn-ghost" onClick={() => onDismiss(movie.id)}>
            Not for me
          </button>
        </div>
      </div>
    </div>
  );
}