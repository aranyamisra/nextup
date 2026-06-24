export function injectStyles() {
  if (document.getElementById("mf-styles")) return;
  const s = document.createElement("style");
  s.id = "mf-styles";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #080b12;
      --bg2:      #0e1220;
      --surface:  rgba(255,255,255,0.04);
      --surf-h:   rgba(255,255,255,0.07);
      --border:   rgba(255,255,255,0.08);
      --border-h: rgba(255,255,255,0.2);
      --gold:     #f5b944;
      --gold2:    #e8a020;
      --crimson:  #e8365d;
      --teal:     #2dd4bf;
      --text:     #f0f2f7;
      --text2:    #8b92a8;
      --text3:    #3d4460;
      --r:        14px;
    }

    body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); overflow-x: hidden; }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-thumb { background: var(--border-h); border-radius: 4px; }

    /* NAV */
    .mf-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 0 2rem; height: 60px; background: rgba(8,11,18,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
    .mf-logo { font-family: 'Bebas Neue', sans-serif; font-size: 1.7rem; letter-spacing: 3px; color: var(--gold); cursor: pointer; user-select: none; }
    .mf-logo span { color: var(--crimson); }
    .mf-nav-links { display: flex; gap: 2rem; }
    .mf-nav-link { font-size: 0.8rem; font-weight: 600; color: var(--text2); cursor: pointer; transition: color 0.2s; letter-spacing: 0.08em; text-transform: uppercase; }
    .mf-nav-link:hover, .mf-nav-link.active { color: var(--text); }

    /* BUTTONS */
    .btn-primary { background: linear-gradient(135deg, var(--gold), var(--gold2)); color: #080b12; font-weight: 700; font-family: 'DM Sans', sans-serif; border: none; border-radius: 50px; padding: 0.85rem 2.25rem; font-size: 0.92rem; cursor: pointer; transition: all 0.2s; white-space: nowrap; letter-spacing: 0.02em; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(245,185,68,0.3); }
    .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; transform: none; box-shadow: none; }
    .btn-secondary { background: var(--surface); color: var(--text); font-weight: 500; border: 1px solid var(--border); border-radius: 50px; padding: 0.75rem 1.75rem; font-size: 0.88rem; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
    .btn-secondary:hover { background: var(--surf-h); border-color: var(--border-h); }
    .btn-ghost { background: transparent; color: var(--text2); font-weight: 500; border: 1px solid var(--border); border-radius: 50px; padding: 0.6rem 1.4rem; font-size: 0.83rem; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
    .btn-ghost:hover { color: var(--text); border-color: var(--border-h); background: var(--surface); }

    /* PAGE */
    .mf-page { animation: fadein 0.35s ease; }
    @keyframes fadein { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

    /* HERO */
    .mf-hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: 6rem 2rem 4rem; max-width: 860px; margin: 0 auto; }
    .mf-hero-tag { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.5rem; }
    .mf-hero-tag::before { content: ''; width: 22px; height: 1px; background: var(--gold); }
    .mf-hero-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3.5rem, 9vw, 7rem); line-height: 0.95; letter-spacing: 2px; margin-bottom: 1.25rem; }
    .mf-hero-title .g { color: var(--gold); }
    .mf-hero-title .r { color: var(--crimson); }
    .mf-hero-sub { font-size: 1.05rem; color: var(--text2); max-width: 500px; line-height: 1.7; margin-bottom: 2.25rem; font-weight: 300; }
    .mf-hero-actions { display: flex; gap: 0.85rem; flex-wrap: wrap; }

    /* TRENDING */
    .mf-section { padding: 3.5rem 2rem; max-width: 1100px; margin: 0 auto; }
    .mf-section-eyebrow { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.6rem; }
    .mf-section-title { font-family: 'DM Serif Display', serif; font-size: 1.75rem; margin-bottom: 1.5rem; }
    .mf-scroll { display: flex; gap: 0.85rem; overflow-x: auto; padding-bottom: 0.75rem; scrollbar-width: thin; }
    .mf-scroll-card { flex: 0 0 150px; border-radius: 12px; overflow: hidden; position: relative; cursor: pointer; transition: transform 0.2s; }
    .mf-scroll-card:hover { transform: scale(1.04); }
    .mf-scroll-card img { width: 100%; height: 225px; object-fit: cover; display: block; }
    .mf-scroll-card-info { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(8,11,18,0.96)); padding: 1.25rem 0.65rem 0.65rem; }
    .mf-scroll-card-title { font-size: 0.75rem; font-weight: 600; color: var(--text); }
    .mf-scroll-card-meta { font-size: 0.68rem; color: var(--text2); margin-top: 0.1rem; }

    /* FILTER PAGE */
    .mf-filter-page { padding: 5.5rem 2rem 4rem; max-width: 900px; margin: 0 auto; }
    .mf-filter-header { margin-bottom: 2.5rem; }
    .mf-filter-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2rem, 5vw, 3.5rem); letter-spacing: 2px; margin-bottom: 0.4rem; }
    .mf-filter-sub { font-size: 0.95rem; color: var(--text2); }

    /* FILTER SECTIONS */
    .mf-filter-section { margin-bottom: 2.25rem; padding-bottom: 2.25rem; border-bottom: 1px solid var(--border); }
    .mf-filter-section:last-of-type { border-bottom: none; }
    .mf-filter-label { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.85rem; display: flex; align-items: center; gap: 0.5rem; }
    .mf-filter-hint { font-size: 0.72rem; color: var(--text3); margin-left: auto; font-weight: 400; letter-spacing: 0; text-transform: none; }

    /* CHIP GRID */
    .mf-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .mf-chip { padding: 0.45rem 1rem; border-radius: 50px; border: 1px solid var(--border); background: var(--surface); font-size: 0.82rem; font-weight: 500; color: var(--text2); cursor: pointer; transition: all 0.15s; user-select: none; white-space: nowrap; }
    .mf-chip:hover { border-color: var(--border-h); color: var(--text); background: var(--surf-h); }
    .mf-chip.active { border-color: var(--gold); background: rgba(245,185,68,0.1); color: var(--gold); font-weight: 600; }
    .mf-chip.active-platform { border-color: var(--teal); background: rgba(45,212,191,0.08); color: var(--teal); font-weight: 600; }

    /* YEAR RANGE */
    .mf-year-range { display: flex; flex-direction: column; gap: 0.75rem; }
    .mf-year-inputs { display: flex; align-items: center; gap: 0.75rem; }
    .mf-year-input { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 0.6rem 0.85rem; font-size: 0.9rem; font-family: 'DM Sans', sans-serif; color: var(--text); width: 90px; text-align: center; transition: border-color 0.2s; }
    .mf-year-input:focus { outline: none; border-color: var(--gold); }
    .mf-year-sep { color: var(--text3); font-size: 0.85rem; }
    .mf-range-slider { -webkit-appearance: none; width: 100%; height: 3px; border-radius: 2px; background: var(--border); outline: none; }
    .mf-range-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: var(--gold); cursor: pointer; }

    /* SKELETON */
    .mf-skel { background: linear-gradient(90deg, var(--surface) 25%, var(--surf-h) 50%, var(--surface) 75%); background-size: 200% 100%; animation: skel 1.4s ease infinite; border-radius: 8px; }
    @keyframes skel { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

    /* RESULTS PAGE */
    .mf-results { padding: 5.5rem 2rem 4rem; max-width: 860px; margin: 0 auto; }
    .mf-results-header { margin-bottom: 2rem; }
    .mf-results-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2rem, 5vw, 3.5rem); letter-spacing: 2px; margin-bottom: 0.35rem; }
    .mf-results-sub { font-size: 0.9rem; color: var(--text2); }

    /* MOVIE CARD */
    .mf-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; margin-bottom: 1.25rem; transition: border-color 0.2s; display: flex; }
    .mf-card:hover { border-color: var(--border-h); }
    .mf-card-poster { width: 160px; flex-shrink: 0; }
    .mf-card-poster img { width: 100%; height: 100%; object-fit: cover; display: block; min-height: 240px; }
    .mf-card-poster-empty { width: 100%; min-height: 240px; background: var(--surface); display: flex; align-items: center; justify-content: center; font-size: 2rem; }
    .mf-card-body { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
    .mf-card-title { font-family: 'DM Serif Display', serif; font-size: 1.35rem; color: var(--text); line-height: 1.2; }
    .mf-card-meta { display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap; }
    .mf-card-year { font-size: 0.78rem; color: var(--text2); }
    .mf-card-rating { color: var(--gold); font-weight: 700; font-size: 0.82rem; }
    .mf-card-runtime { font-size: 0.78rem; color: var(--text2); }
    .mf-badge { font-size: 0.67rem; font-weight: 600; padding: 0.18rem 0.55rem; border-radius: 50px; border: 1px solid var(--border); color: var(--text2); background: var(--surface); }
    .mf-badge-plat { border-color: rgba(45,212,191,0.35); color: var(--teal); background: rgba(45,212,191,0.07); }
    .mf-card-overview { font-size: 0.86rem; color: var(--text2); line-height: 1.6; flex: 1; }
    .mf-card-actions { display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 0.5rem; }

    /* AMBIENT ORBS */
    .mf-orb { position: fixed; pointer-events: none; border-radius: 50%; filter: blur(80px); opacity: 0.13; z-index: 0; }
  .mf-orb-1 { width: 600px; height: 600px; background: var(--gold);   top: -200px; right: -100px; }
  .mf-orb-2 { width: 400px; height: 400px; background: var(--crimson); bottom: 100px; left: -100px; }

    /* MOBILE */
    @media (max-width: 640px) {
      .mf-nav-links { display: none; }
      .mf-card { flex-direction: column; }
      .mf-card-poster { width: 100%; height: 200px; }
      .mf-card-poster img { height: 200px; }
      .mf-hero { padding: 5.5rem 1.25rem 3rem; }
      .mf-section { padding: 2.5rem 1.25rem; }
      .mf-filter-page { padding: 5rem 1.25rem 3rem; }
      .mf-results { padding: 5rem 1.25rem 3rem; }
    }
  `;
  document.head.appendChild(s);
}