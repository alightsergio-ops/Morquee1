
import { Poster } from "./Poster";

export function MovieRow({ movie, onEdit, onOpen }) {
  const genres = movie.genres?.join(", ") || "—";

  const preview = movie.summary
    ? movie.summary.replace(/<[^>]*>/g, "").slice(0, 140)
    : "No description available.";

  return (
    <tr>
      <td>
        <Poster src={movie.image} title={movie.title} />
      </td>

      <td>
        <button
          type="button"
          className="title-button"
          onClick={() => onOpen(movie)}
        >
          {movie.title}
        </button>

        <p className="summary">{preview}</p>
      </td>

      <td className="year">{movie.year ?? "—"}</td>

      <td>
        {movie.runtime != null
          ? `${movie.runtime} min`
          : "Unknown"}
      </td>

      <td>{genres}</td>

      <td className="rating">{movie.rating ?? "—"}</td>

      <td>
        <button
          type="button"
          className="text-button"
          onClick={() => onEdit(movie)}
        >
          Edit
        </button>
      </td>
    </tr>
  );
}
