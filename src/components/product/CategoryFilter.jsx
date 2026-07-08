import { CATEGORIES } from "../../data/mockProducts.js";

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
      {CATEGORIES.map((c) => (
        <button
          key={c.id}
          onClick={() => onChange(c.id)}
          className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap border transition-colors ${
            active === c.id
              ? "bg-indigo-600 border-indigo-600 text-white"
              : "bg-white border-gray-200 text-gray-600 hover:border-indigo-300"
          }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
