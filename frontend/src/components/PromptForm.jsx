import { useState } from "react";
import { generateContent } from "../services/api";
import ContentCard from "./ContentCard";
import Toast from "./Toast";
import LoadingSkeleton from "./LoadingSkeleton";
import LoadingSpinner from "./LoadingSpinner";

/**
 * PromptForm Component
 * Main form for user input to generate social media content
 */
export default function PromptForm() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");
  const [audience, setAudience] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  // Available tone options
  const toneOptions = [
    {
      value: "professional",
      label: "💼 Professional",
      description: "Formal and business-focused",
    },
    {
      value: "casual",
      label: "😊 Casual",
      description: "Friendly and approachable",
    },
    {
      value: "humorous",
      label: "😄 Humorous",
      description: "Witty and entertaining",
    },
    {
      value: "inspirational",
      label: "🌟 Inspirational",
      description: "Motivating and uplifting",
    },
    {
      value: "educational",
      label: "📚 Educational",
      description: "Informative and instructive",
    },
  ];

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate inputs
    if (!topic.trim()) return setError("Please enter a topic");
    if (!audience.trim()) return setError("Please enter your target audience");

    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const response = await generateContent(topic, tone, audience);

      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.error || "Failed to generate content");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="mb-6 rounded-2xl p-6 border border-slate-300 bg-white/70 backdrop-blur-md shadow-xl transition-all duration-300"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">
              Create Content
            </h2>
            <p className="text-slate-600 text-sm mb-6">
              Fill in the prompt details and get platform-optimized content.
            </p>

            {error && (
              <Toast
                type="error"
                message={error}
                onClose={() => setError(null)}
              />
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="AI in healthcare, sustainable fashion..."
                className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                disabled={loading}
                maxLength={500}
              />
              <div className="text-xs text-slate-500 mt-1 flex justify-between">
                <span>{topic.length}/500</span>
                <span className="text-slate-400">
                  Tip: be specific for better results
                </span>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                disabled={loading}
              >
                {toneOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Target Audience
              </label>
              <input
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="tech professionals, small business owners..."
                className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                disabled={loading}
                maxLength={500}
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-cyan-600 to-teal-600 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:scale-[1.01]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⚙️</span> Generating...
                  </span>
                ) : (
                  <span>✨ Generate</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setTopic("");
                  setAudience("");
                  setResult(null);
                  setError(null);
                }}
                className="px-4 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg"
              >
                Reset
              </button>
            </div>
          </form>

          {/* Small status note */}
          <div className="text-xs text-slate-600">
            <p>Results are generated via an n8n AI Agent workflow.</p>
            <p className="mt-2">
              If you see service errors, check backend & n8n.
            </p>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-7">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-slate-900">Preview</h3>
            <p className="text-sm text-slate-600">
              Live preview of generated content and quick actions.
            </p>
          </div>

          {loading && (
            <div className="space-y-4">
              <LoadingSpinner />
              <LoadingSkeleton />
              <LoadingSkeleton />
            </div>
          )}

          {!loading && result && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ContentCard platform="linkedin" data={result.linkedin} />
              <ContentCard platform="instagram" data={result.instagram} />
            </div>
          )}

          {!loading && !result && (
            <div className="p-8 rounded-xl border border-slate-300 bg-white/65">
              <p className="text-slate-600">
                No results yet. Enter details and click{" "}
                <strong>Generate</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
