export default function Nav({ page, setPage }) {
  return (
    <nav className="mf-nav">
      <div className="mf-logo" onClick={() => setPage("home")}>
        NEXT<span>UP</span>
      </div>
      <div className="mf-nav-links">
        <span className={`mf-nav-link${page === "home" ? " active" : ""}`} onClick={() => setPage("home")}>Home</span>
        <span className={`mf-nav-link${page === "filter" ? " active" : ""}`} onClick={() => setPage("filter")}>Discover</span>
        <span className={`mf-nav-link${page === "pick" ? " active" : ""}`} onClick={() => setPage("pick")}>Pick For Me</span>
      </div>
    </nav>
  );
}