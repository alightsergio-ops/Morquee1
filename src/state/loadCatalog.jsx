export async function loadCatalog() {
  const response = await fetch("https://api.tvmaze.com/shows");

  if (!response.ok) {
    throw new Error("Failed loading shows");
  }

  const data = await response.json();

  const shows = data.slice(0, 100);

  const formattedShows = shows.map((show) => ({
    id: show.id,
    title: show.name,
    year: show.premiered?.slice(0, 4),
    genres: show.genres,
    rating: show.rating?.average,
    image: show.image?.medium,
    imageLarge: show.image?.original,
    summary: show.summary,
    runtime: show.runtime,
    status: show.status,
    language: show.language,
  }));

  return formattedShows;
}