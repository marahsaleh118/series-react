import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

function App() {
    const [onlyRunning, setOnlyRunning] = useState(false);
    const [sortByYear, setSortByYear] = useState(false);
    const [savedSeries, setSavedSeries] = useState([]);

    function toggleSaved(id) {
  setSavedSeries(prev =>
    prev.includes(id)
      ? prev.filter(item => item !== id)
      : [...prev, id]
  );
}

    let visibleSeries = [...series];

    if (onlyRunning) {
        visibleSeries = visibleSeries.filter(s => !s.ended);
    }

    if (sortByYear) {
        visibleSeries.sort((a, b) => a.startYear - b.startYear);
    }

    return (
        <>
            <Header
              platform={platform}
              count={series.length}
              savedCount={savedSeries.length}
            />

            <main className="page">
                <div className="toolbar">
                    <button
                        className={onlyRunning ? "btn btn--active" : "btn"}
                        onClick={() => setOnlyRunning(!onlyRunning)}
                    >
                        רק סדרות משודרות
                    </button>

                    <button
                        className={sortByYear ? "btn btn--active" : "btn"}
                        onClick={() => setSortByYear(!sortByYear)}
                    >
                        מיון לפי שנה
                    </button>
                </div>

                <h2 className="page__title">
                    הסדרות ({visibleSeries.length})
                </h2>

              <SeriesList
                series={visibleSeries}
                savedSeries={savedSeries}
                toggleSaved={toggleSaved}
              />    
           </main>
        </>
    );
}

export default App;