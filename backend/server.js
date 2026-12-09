
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5175",
  "http://localhost:5176",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS"));
    },
  })
);

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    message: "Sergio AI Backend is running!",
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const {
      message,
      movies = [],
      history = [],
    } = req.body;

    if (!process.env.OPENROUTER_API_KEY) {
      return res.status(500).json({
        error: "OpenRouter API key is missing.",
      });
    }

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        error: "Please enter a message.",
      });
    }

    if (!Array.isArray(movies)) {
      return res.status(400).json({
        error: "Movies must be an array.",
      });
    }

    const catalog = movies.slice(0, 100).map((movie) => ({
      id: movie.id,
      title: movie.title,
      year: movie.year,
      genres: movie.genres,
      rating: movie.rating,
      runtime: movie.runtime,
      status: movie.status,
      language: movie.language,
      summary: movie.summary,
    }));

    const systemPrompt = `
You are Sergio AI, a friendly movie and TV show assistant.

Your job is to help customers discover shows in the Sergio Catalog.

Here is the available catalog:
${JSON.stringify(catalog)}

RULES:
1. Recommend shows from the provided catalog.
2. Never invent shows or ratings.
3. Use genres, ratings, runtime and descriptions.
4. If a show is not in the catalog, say so honestly.
5. Explain why you recommend a show.
6. Be friendly and conversational.
7. Use catalog data when asked about a show.
8. Reply in the customer's language.
`;

    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string"
          )
          .slice(-10)
      : [];

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openrouter/free",
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            ...safeHistory,
            {
              role: "user",
              content: message.trim(),
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || data.error) {
      console.error("OpenRouter error:", data.error);

      return res.status(502).json({
        error: data.error?.message || "AI request failed.",
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      throw new Error("AI returned an empty response.");
    }

    return res.json({ reply });

  } catch (error) {
    console.error("Server error:", error.message);

    return res.status(500).json({
      error: "Something went wrong. Please try again.",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Sergio AI running on port ${PORT}`);
});
