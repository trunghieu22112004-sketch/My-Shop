import { Star } from "lucide-react";

export default function Rating({ value, count, size = 12 }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            className={i <= Math.round(value) ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}
          />
        ))}
      </div>
      {count != null && <span className="text-xs text-gray-400">({count})</span>}
    </div>
  );
}
