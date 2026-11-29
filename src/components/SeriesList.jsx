import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series, savedSeries, toggleSaved }) {
  return (
    <section className="series-list">
      {series.map((s) => (
        <SeriesCard
          key={s.title}
          title={s.title}
          genre={s.genre}
          startYear={s.startYear}
          creator={s.creator.name}
          ended={s.ended}
          nextYear={s.nextSeason?.year}
          seasons={s.seasons}
          saved={savedSeries.includes(s.title)}
          onToggleSaved={() => toggleSaved(s.title)}
        />
      ))}
    </section>
  );
}

export default SeriesList;