import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import PromptForm from "./components/PromptForm";
import { checkHealth } from "./services/api";
import "./index.css";

function App() {
  const [healthStatus, setHealthStatus] = useState(null);

  useEffect(() => {
    // Check backend health on component mount
    const checkBackendHealth = async () => {
      const isHealthy = await checkHealth();
      setHealthStatus(isHealthy);
      if (!isHealthy) {
        console.warn(
          "⚠️ Backend server is not responding. Make sure it's running: npm run dev (in backend folder)",
        );
      }
    };

    checkBackendHealth();

    // Check health every 30 seconds
    const interval = setInterval(checkBackendHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-shell min-h-screen text-slate-900">
      <Navbar />

      {/* Health Status Banner */}
      {healthStatus === false && (
        <div className="border-b border-amber-300 bg-amber-100 p-4 text-center text-amber-900 text-sm shadow-sm">
          <p className="mb-2 font-semibold">Backend Connection Failed</p>
          <p className="text-xs">
            Make sure both the backend and n8n are running:
          </p>
          <div className="mt-2 flex gap-4 justify-center flex-wrap text-slate-900 font-mono text-xs bg-white/70 p-3 rounded-lg inline-block">
            <code>Backend: npm run dev</code>
            <code>n8n: n8n start</code>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="mb-12 text-center fade-in-up">
          <h2 className="text-5xl sm:text-6xl font-black mb-4 leading-tight tracking-tight text-balance">
            Publish Better. Faster.
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Create platform-specific social media content instantly with our AI
            agent workflow powered by n8n and OpenAI.
          </p>
        </div>

        {/* Main Form Component */}
        <PromptForm />

        {/* Features Section */}
        <div className="mt-20 pt-16 border-t border-slate-300/70 fade-in-up" style={{ animationDelay: "120ms" }}>
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Why Use Our Agent?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card p-6 rounded-xl border border-cyan-200 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1">
              <p className="text-2xl mb-2">🎯</p>
              <p className="font-bold text-slate-900 mb-1">Platform Smart</p>
              <p className="text-sm text-slate-600">
                AI understands platform differences
              </p>
            </div>

            <div className="glass-card p-6 rounded-xl border border-amber-200 hover:border-amber-400 transition-all duration-300 hover:-translate-y-1">
              <p className="text-2xl mb-2">📋</p>
              <p className="font-bold text-slate-900 mb-1">Complete Package</p>
              <p className="text-sm text-slate-600">
                Posts, captions, hashtags & CTA
              </p>
            </div>

            <div className="glass-card p-6 rounded-xl border border-emerald-200 hover:border-emerald-400 transition-all duration-300 hover:-translate-y-1">
              <p className="text-2xl mb-2">⚡</p>
              <p className="font-bold text-slate-900 mb-1">Lightning Fast</p>
              <p className="text-sm text-slate-600">Results in seconds</p>
            </div>

            <div className="glass-card p-6 rounded-xl border border-rose-200 hover:border-rose-400 transition-all duration-300 hover:-translate-y-1">
              <p className="text-2xl mb-2">🤖</p>
              <p className="font-bold text-slate-900 mb-1">AI Agent Powered</p>
              <p className="text-sm text-slate-600">n8n + OpenAI integration</p>
            </div>
          </div>
        </div>

        {/* Architecture Info */}
        <div className="mt-16 p-8 glass-card rounded-xl border border-slate-300 fade-in-up" style={{ animationDelay: "200ms" }}>
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Technology Stack
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-slate-700">
            <div>Frontend: React + Vite</div>
            <div>Backend: Node.js + Express</div>
            <div>Workflow: n8n</div>
            <div>AI: OpenAI API</div>
            <div>Styling: TailwindCSS</div>
            <div>HTTP Client: Axios</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
