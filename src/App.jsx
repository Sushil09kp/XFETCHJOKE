import { useState } from "react";
import "./App.css";

const API_URL = "https://official-joke-api.appspot.com/random_joke";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    // Nayi request se pehle purana joke aur error saaf
    setJoke(null);
    setError("");
    setLoading(true);

    try {
      const response = await fetch(API_URL);
      // fetch 500 jaise errors pe khud fail nahi hota, isliye manually check
      if (!response.ok) {
        throw new Error("Request failed");
      }
      const data = await response.json();
      setJoke({ setup: data.setup, punchline: data.punchline });
    } catch {
      setError("Could not fetch a joke. Try again.");
    } finally {
      // Success ho ya fail, loading band
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Random Joke</h1>
        <p className="subtitle">Click the button to fetch a fresh one.</p>

        <button className="fetch-btn" onClick={fetchJoke} disabled={loading}>
          {loading ? "Fetching..." : "Fetch joke"}
        </button>

        {!loading && !joke && !error && <p className="status">No joke yet.</p>}

        {joke && (
          <div className="joke">
            <p className="setup">{joke.setup}</p>
            <p className="punchline">{joke.punchline}</p>
          </div>
        )}

        {error && (
          <div className="error-box">
            <p className="error">{error}</p>
            <button className="link-btn" onClick={fetchJoke}>
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;