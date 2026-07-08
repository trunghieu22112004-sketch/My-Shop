import { useState } from "react";
import { ChevronDown } from "lucide-react";

const OPTIONS = [
  { id: "popular", label: "Phổ biến nhất" },
  { id: "price_asc", label: "Giá: thấp đến cao" },
  { id: "price_desc", label: "Giá: cao đến thấp" },
  { id: "rating", label: "Đánh giá cao nhất" },
];

export default function SortDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const current = OPTIONS.find((o) => o.id === value);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 hover:border-indigo-300"
      >
        {current.label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1">
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              onClick={() => { onChange(o.id); setOpen(false); }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${value === o.id ? "text-indigo-600 font-medium" : "text-gray-600"}`}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
