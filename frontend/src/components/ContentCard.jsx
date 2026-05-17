import { useState } from "react";

/**
 * ContentCard Component
 * Displays generated content for a specific social media platform
 */
export default function ContentCard({ platform, data }) {
  const [copied, setCopied] = useState(null);

  // Handle copy to clipboard
  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  // Determine platform-specific styling and content
  const isLinkedIn = platform === "linkedin";
  const content = data.post || data.caption;

  const platformColor = isLinkedIn
    ? "from-sky-500 to-cyan-600"
    : "from-rose-500 to-orange-500";
  const platformBg = isLinkedIn ? "bg-cyan-50" : "bg-rose-50";
  const platformBorder = isLinkedIn ? "border-cyan-300" : "border-rose-300";
  const platformIcon = isLinkedIn ? "💼" : "📷";
  const platformLabel = isLinkedIn ? "Professional" : "Creator";
  const characterLimit = isLinkedIn ? 200 : 150;
  const glowClass = isLinkedIn
    ? "hover:shadow-cyan-300/50"
    : "hover:shadow-rose-300/50";

  return (
    <div
      className={`rounded-2xl border ${platformBorder} ${platformBg} p-6 transition-all duration-300 hover:shadow-xl ${glowClass}`}
    >
      {/* Platform Header */}
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platformColor} flex items-center justify-center text-2xl shadow-lg`}
          >
            {platformIcon}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg capitalize">
              {platform}
            </h3>
            <p className="text-xs text-slate-500">{platformLabel} Content</p>
          </div>
        </div>
        <button
          onClick={() => handleCopy(content, "content")}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm rounded-lg transition-all duration-200 flex items-center gap-2 font-medium hover:shadow-lg"
        >
          {copied === "content" ? "✓ Copied!" : "📋 Copy"}
        </button>
      </div>

      {/* Main Content */}
      <div className="mb-6">
        <p className="text-slate-800 leading-relaxed text-sm sm:text-base mb-4 bg-white p-4 rounded-lg border border-slate-200">
          {content}
        </p>
        <p className="text-xs text-slate-500 flex justify-between">
          <span>{content.length} characters</span>
          <span
            className={
              content.length > characterLimit
                ? "text-orange-600 font-semibold"
                : ""
            }
          >
            Limit: {characterLimit}
          </span>
        </p>
      </div>

      {/* Hashtags Section */}
      <div className="mb-6 pb-6 border-b border-slate-200">
        <p className="text-xs font-bold text-slate-600 mb-3 uppercase tracking-widest">
          🏷️ Hashtags ({data.hashtags.length})
        </p>
        <div className="flex flex-wrap gap-2">
          {data.hashtags.map((tag, index) => (
            <button
              key={index}
              onClick={() => handleCopy(tag, `tag-${index}`)}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 text-cyan-700 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer hover:shadow-md border border-slate-200"
              title="Click to copy"
            >
              {copied === `tag-${index}` ? "✓" : tag}
            </button>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div>
        <p className="text-xs font-bold text-slate-600 mb-3 uppercase tracking-widest">
          🚀 Call to Action
        </p>
        <div className="bg-white rounded-lg p-4 flex items-center justify-between border border-slate-200">
          <p className="text-slate-800 text-sm font-medium">{data.cta}</p>
          <button
            onClick={() => handleCopy(data.cta, "cta")}
            className="ml-3 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold rounded transition-all duration-200 hover:shadow-lg"
          >
            {copied === "cta" ? "✓" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
