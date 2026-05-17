// Loading spinner component with animation
export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* Animated spinner */}
      <div className="relative w-20 h-20 mb-6">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-purple-500 animate-spin"></div>
        {/* Middle rotating ring */}
        <div
          className="absolute inset-3 rounded-full border-4 border-transparent border-b-blue-400 animate-spin"
          style={{ animationDirection: "reverse" }}
        ></div>
        {/* Inner pulsing dot */}
        <div className="absolute inset-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 animate-pulse"></div>
      </div>

      {/* Loading text */}
      <p className="text-gray-300 text-lg font-semibold mb-2">
        Generating content...
      </p>
      <p className="text-gray-500 text-sm">This usually takes 5-10 seconds</p>

      {/* Progress dots */}
      <div className="flex gap-2 mt-4">
        <span className="text-gray-500 animate-bounce">●</span>
        <span
          className="text-gray-500 animate-bounce"
          style={{ animationDelay: "0.2s" }}
        >
          ●
        </span>
        <span
          className="text-gray-500 animate-bounce"
          style={{ animationDelay: "0.4s" }}
        >
          ●
        </span>
      </div>
    </div>
  );
}
