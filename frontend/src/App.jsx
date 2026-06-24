import { useState, useEffect } from "react";
import { injectStyles } from "./styles";
import Nav from "./components/Nav";
import HomePage from "./pages/HomePage";
import FilterPage from "./pages/FilterPage";
import ResultsPage from "./pages/ResultsPage";
import PickerPage from "./pages/PickerPage";

export default function App() {
  useEffect(() => { injectStyles(); }, []);

  const [page, setPage]       = useState("home");
  const [filters, setFilters] = useState(null);

  const navigate = (p) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setPage(p);
  };

  return (
    <div>
      <Nav page={page} setPage={navigate} />
      <main>
        {page === "home"    && <HomePage    setPage={navigate} />}
        {page === "filter"  && <FilterPage  setPage={navigate} setFilters={setFilters} />}
        {page === "results" && <ResultsPage setPage={navigate} filters={filters} />}
        {page === "pick" && <PickerPage setPage={navigate} />}
      </main>
    </div>
  );
}

