
import { useState } from "react";

const EMPTY = {
  title: "",
  year: "",
  runtime: "",
  status: "",
  language: "",
  genres: "",
  rating: "",
  image: "",
  summary: "",
};

export function MovieForm({ setMovies, setError }) {
  const [draft, setDraft] = useState(EMPTY);

  function updateField(event) {
    const { name, value } = event.target;

    setDraft((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function addMovie(event) {
    event.preventDefault();

    if (!draft.title.trim()) {
      setError("Show title is required.");
      return;
    }

    const newMovie = {
      id: Date.now(),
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
      image: draft.image.trim(),
      imageLarge: draft.image.trim(),
      summary: draft.summary.trim(),
    };

    setMovies((current) => [newMovie, ...(current || [])]);

    setError("");
    setDraft(EMPTY);
  }

  return (
    <form className="panel" onSubmit={addMovie}>
      <p className="eyebrow">Add</p>
      <h2>New show</h2>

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
          placeholder="Running, Ended..."
        />
      </label>

      <label>
        Language
        <input
          name="language"
          value={draft.language}
          onChange={updateField}
          placeholder="English"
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
        Poster URL
        <input
          name="image"
          value={draft.image}
          onChange={updateField}
          placeholder="https://example.com/poster.jpg"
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

      <button className="primary" type="submit">
        Add show
      </button>
    </form>
  );
}
