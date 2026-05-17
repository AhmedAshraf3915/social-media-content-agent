import React, { useState } from "react";
import { generatePosts } from "../services/n8nApi";

export default function SocialMediaAgent() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await generatePosts({ topic, tone });
      setResult(res);
    } catch (err) {
      setResult({ error: err.message || String(err) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Social Media Content Agent</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Topic</label>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
            style={{ width: "100%" }}
          />
        </div>
        <div>
          <label>Tone</label>
          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option value="professional">Professional</option>
            <option value="casual">Casual</option>
            <option value="funny">Funny</option>
          </select>
        </div>
        <button type="submit" disabled={loading} style={{ marginTop: 8 }}>
          {loading ? "Generating…" : "Generate Posts"}
        </button>
      </form>

      {result && (
        <div style={{ marginTop: 16 }}>
          <h3>Result</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
