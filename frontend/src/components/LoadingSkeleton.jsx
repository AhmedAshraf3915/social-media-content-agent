export default function LoadingSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-700 p-6 bg-gray-800 bg-opacity-40 animate-pulse">
      <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
      <div className="h-3 bg-gray-700 rounded w-full mb-3"></div>
      <div className="h-3 bg-gray-700 rounded w-5/6 mb-3"></div>
      <div className="h-10 bg-gray-700 rounded w-1/3 mt-6"></div>
    </div>
  );
}
