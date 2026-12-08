
import { Poster } from "./Poster";

export function MovieDetail({ movie, onClose }) {
  if (!movie) return null;

  const genres = movie.genres?.join(", ") || "No genres";

  const summary = movie.summary
    ? movie.summary.replace(/<[^>]*>/g, "")
    : "No description was provided.";

  return (
    <article className="detail">
      <Poster
        src={movie.imageLarge || movie.image}
        title={movie.title}
      />

      <div>
        <p className="eyebrow">Full record</p>

        <h2>{movie.title}</h2>

        <p className="quiet">
          Year: {movie.year ?? "Unknown"}
        </p>

        <p className="quiet">
          Runtime: {movie.runtime != null
            ? `${movie.runtime} minutes`
            : "Unknown"}
        </p>

        <p className="quiet">
          Status: {movie.status || "Unknown"}
        </p>

        <p className="quiet">
          Language: {movie.language || "Unknown"}
        </p>

        <p className="quiet">
          Genres: {genres}
        </p>

        <p className="quiet">
          Rating: {movie.rating ?? "Not rated"}
        </p>

        <p className="full-summary">
          {summary}
        </p>

        <button
          type="button"
          className="step"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </article>
  );
}
