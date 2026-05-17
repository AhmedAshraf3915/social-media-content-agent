// Navbar component - Header with branding and status indicator
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-300/80 bg-white/80 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 text-white grid place-items-center text-xl shadow-md">
              n
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Social Media Agent
              </h1>
              <p className="text-xs text-slate-500">
                n8n-first content studio
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2 text-slate-600">
            <p className="text-sm hidden sm:block">
              Powered by n8n + OpenAI
            </p>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>
        </div>
      </div>
    </nav>
  );
}
