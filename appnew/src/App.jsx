import React, { useState } from "react";
import "./App.css";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = () => {
    if (!longUrl.startsWith("http")) {
      alert("Please enter a valid URL starting with http or https");
      return;
    }

    // Simulate a shortened URL (no backend)
    const randomId = Math.random().toString(36).substr(2, 6);
    setShortUrl(`https://short.ly/${randomId}`);
  };

  return (
    <div className="container">
      <h1>🔗 URL Shortener</h1>
      <input
        type="text"
        placeholder="Enter long URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
      />
      <button onClick={handleShorten}>Shorten URL</button>

      {shortUrl && (
        <div className="result">
          <p>Short URL:</p>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
