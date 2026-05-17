import { useEffect } from "react";

export default function Toast({ type = "info", message, onClose }) {
  useEffect(() => {
    const t = setTimeout(() => onClose && onClose(), 4500);
    return () => clearTimeout(t);
  }, [onClose]);

  const bg = type === "error" ? "bg-red-700" : "bg-green-700";

  return (
    <div
      className={`p-3 rounded-lg shadow-lg ${bg} text-white text-sm`}
      role="status"
    >
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="font-semibold">
            {type === "error" ? "Error" : "Notice"}
          </p>
          <p className="mt-1 text-xs">{message}</p>
        </div>
        <button
          onClick={() => onClose && onClose()}
          className="text-sm opacity-80 hover:opacity-100"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
