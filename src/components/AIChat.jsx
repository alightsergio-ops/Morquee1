
import { useState } from "react";
import "./AIChat.css";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

export function AIChat({ movies = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! 👋 I'm Sergio AI. How can I help you discover a great show today?",
    },
  ]);

  async function handleSend() {
    if (!message.trim() || loading) return;

    if (!API_URL) {
      setError("Backend URL is missing. Check Netlify environment variables.");
      return;
    }

    const userMessage = message.trim();

    const history = messages.map((item) => ({
      role: item.role,
      content: item.content,
    }));

    setMessages((previous) => [
      ...previous,
      { role: "user", content: userMessage },
    ]);

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          movies,
          history,
        }),
      });

      const responseText = await response.text();

      let data;

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(
          `Backend returned invalid response. HTTP status: ${response.status}`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.error || `Backend request failed: ${response.status}`
        );
      }

      if (!data.reply) {
        throw new Error(
          "Backend did not return an AI reply. Check Render logs."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (err) {
      setError(err.message || "Could not connect to Sergio AI.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-chat">
      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <div>
              <h3>Sergio AI</h3>
              <span>Movie & TV Show Assistant</span>
            </div>

            <button
              className="ai-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`ai-message ${item.role}`}
              >
                {item.content}
              </div>
            ))}

            {loading && (
              <div className="ai-message assistant">
                Sergio AI is thinking...
              </div>
            )}
          </div>

          {error && <p className="ai-error">{error}</p>}

          <form
            className="ai-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              placeholder="Ask about movies..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
      )}

      <button
        className="ai-chat-toggle"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="Open Sergio AI chat"
      >
        {isOpen ? "×" : "💬"}
      </button>
    </div>
  );
}
