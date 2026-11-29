import Header from "./components/Header.jsx";
import SeriesCard from "./components/SeriesCard.jsx";
import { platform, series } from "./data/series.js";

function App() {
    return (
        <>
            <Header platform={platform} count={series.length} />

<SeriesCard
    title="Desert Signal"
    genre={series.find(s => s.title === "Desert Signal").genre}
    startYear={series.find(s => s.title === "Desert Signal").startYear}
    creator={series.find(s => s.title === "Desert Signal").creator.name}
    ended={false}
    nextYear={2027}
    seasons={[]}
/>
        </>
    );
}

export default App;
