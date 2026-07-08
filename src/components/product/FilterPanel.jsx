import { SlidersHorizontal } from "lucide-react";
import { BRANDS } from "../../data/mockProducts.js";
import Rating from "../ui/Rating.jsx";

const fmt = (n) => n.toLocaleString("vi-VN") + " đ";

export default function FilterPanel({ filters, onChange }) {
  const toggleBrand = (b) => {
    const has = filters.brands.includes(b);
    onChange({ ...filters, brands: has ? filters.brands.filter((x) => x !== b) : [...filters.brands, b] });
  };

  return (
    <aside className="w-full xl:w-56 shrink-0 space-y-6">
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <SlidersHorizontal size={14} /> Bộ lọc
        </h4>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Thương hiệu</h5>
        <div className="space-y-1.5">
          {BRANDS.map((b) => (
            <label key={b} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.brands.includes(b)}
                onChange={() => toggleBrand(b)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              {b}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Khoảng giá</h5>
        <input
          type="range"
          min={0}
          max={30000000}
          step={500000}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>0 đ</span>
          <span>{fmt(filters.maxPrice)}</span>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Đánh giá</h5>
        <div className="space-y-1.5">
          {[4, 3, 2, 1].map((r) => (
            <label key={r} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === r}
                onChange={() => onChange({ ...filters, minRating: filters.minRating === r ? 0 : r })}
                className="text-indigo-600 focus:ring-indigo-500"
              />
              <Rating value={r} size={11} />
              <span className="text-xs text-gray-400">trở lên</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => onChange({ brands: [], maxPrice: 30000000, minRating: 0 })}
        className="text-xs text-indigo-600 hover:underline"
      >
        Xóa tất cả bộ lọc
      </button>
    </aside>
  );
}