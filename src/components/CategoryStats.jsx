
export function CategoryStats({ movies }) {
  const genreCounts = {};

  movies.forEach((movie) => {
    movie.genres.forEach((genre) => {
      genreCounts[genre] = (genreCounts[genre] || 0) + 1;
    });
  });

  return (
    <div className="category-stats">
      <h3>Genre Statistics</h3>

      {Object.entries(genreCounts).map(([genre, count]) => (
        <span className="genre-count" key={genre}>
          {genre}: {count}
        </span>
      ))}
    </div>
  );
}
