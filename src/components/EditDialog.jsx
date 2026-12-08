
import { useEffect, useState } from "react";

export function EditDialog({ movie, onClose, setMovies, setError }) {
  const [draft, setDraft] = useState({
    title: "",
    year: "",
    runtime: "",
    status: "",
    language: "",
    genres: "",
    rating: "",
    summary: "",
  });

  useEffect(() => {
    if (!movie) return;

    setDraft({
      title: movie.title || "",
      year: movie.year ? String(movie.year) : "",
      runtime: movie.runtime != null ? String(movie.runtime) : "",
      status: movie.status || "",
      language: movie.language || "",
      genres: movie.genres?.join(", ") || "",
      rating: movie.rating != null ? String(movie.rating) : "",
      summary: movie.summary || "",
    });
  }, [movie]);

  if (!movie) return null;

  function updateField(event) {
    const { name, value } = event.target;

    setDraft((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function saveMovie(event) {
    event.preventDefault();

    if (!draft.title.trim()) {
      setError("Show title is required.");
      return;
    }

    const updatedMovie = {
      ...movie,
      title: draft.title.trim(),
      year: draft.year ? Number(draft.year) : null,
      runtime: draft.runtime ? Number(draft.runtime) : null,
      status: draft.status.trim(),
      language: draft.language.trim(),
      genres: draft.genres
        .split(",")
        .map((genre) => genre.trim())
        .filter(Boolean),
      rating: draft.rating ? Number(draft.rating) : null,
      summary: draft.summary.trim(),
    };

    setMovies((current) =>
      current.map((item) =>
        item.id === movie.id ? updatedMovie : item
      )
    );

    setError("");
    onClose();
  }

  return (
    <div className="dialog-back" role="presentation" onClick={onClose}>
      <form
        className="dialog"
        role="dialog"
        aria-label="Edit show"
        onClick={(event) => event.stopPropagation()}
        onSubmit={saveMovie}
      >
        <p className="eyebrow">Update</p>
        <h2>{movie.title}</h2>

        <label>
          Title
          <input
            name="title"
            value={draft.title}
            onChange={updateField}
            required
          />
        </label>

        <label>
          Year
          <input
            type="number"
            name="year"
            value={draft.year}
            onChange={updateField}
          />
        </label>

        <label>
          Runtime (minutes)
          <input
            type="number"
            name="runtime"
            value={draft.runtime}
            onChange={updateField}
            min="1"
          />
        </label>

        <label>
          Status
          <input
            name="status"
            value={draft.status}
            onChange={updateField}
          />
        </label>

        <label>
          Language
          <input
            name="language"
            value={draft.language}
            onChange={updateField}
          />
        </label>

        <label>
          Genres
          <input
            name="genres"
            value={draft.genres}
            onChange={updateField}
            placeholder="Drama, Crime"
          />
        </label>

        <label>
          Rating
          <input
            type="number"
            name="rating"
            value={draft.rating}
            onChange={updateField}
            min="0"
            max="10"
            step="0.1"
          />
        </label>

        <label>
          Description
          <textarea
            name="summary"
            value={draft.summary}
            onChange={updateField}
            rows="4"
          />
        </label>

        <div className="dialog-actions">
          <button className="primary" type="submit">
            Save
          </button>

          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
