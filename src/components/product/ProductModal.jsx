import { useState } from "react";
import { X, Minus, Plus, Heart } from "lucide-react";
import Rating from "../ui/Rating.jsx";
import { STORAGE_OPTIONS, COLOR_OPTIONS } from "../../data/mockProducts.js";

const fmt = (n) => n.toLocaleString("vi-VN") + " đ";

export default function ProductModal({ product, onClose, onAddToCart, isWishlisted, onToggleWishlist }) {
  const [qty, setQty] = useState(1);
  const [storage, setStorage] = useState(STORAGE_OPTIONS[0]);
  const [color, setColor] = useState(product.color);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Chi tiết sản phẩm</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700"><X size={18} /></button>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 p-5">
          <div
            className="aspect-square rounded-xl flex items-center justify-center"
            style={{ background: `linear-gradient(160deg, ${color}22, ${color}55)` }}
          >
            <div className="w-32 h-32 rounded-3xl" style={{ background: color }} />
          </div>
          <div>
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-semibold text-lg text-gray-900">{product.name}</h4>
              <button
                onClick={() => onToggleWishlist(product)}
                className={`shrink-0 mt-0.5 hover:text-red-500 transition-colors ${isWishlisted ? "text-red-500" : "text-gray-300"}`}
                aria-label="Yêu thích"
              >
                <Heart size={20} className={isWishlisted ? "fill-current" : ""} />
              </button>
            </div>
            <div className="mt-1"><Rating value={product.rating} count={product.reviews} size={14} /></div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-indigo-600">{fmt(product.price)}</span>
              {product.oldPrice && <span className="text-gray-400 line-through text-sm">{fmt(product.oldPrice)}</span>}
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Màu sắc</p>
              <div className="flex gap-2">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-7 h-7 rounded-full border-2 ${color === c ? "border-indigo-600" : "border-transparent"}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Dung lượng</p>
              <div className="flex gap-2">
                {STORAGE_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStorage(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs border ${
                      storage === s ? "border-indigo-600 bg-indigo-50 text-indigo-600" : "border-gray-200 text-gray-600"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <p className="text-xs font-semibold text-gray-500 uppercase">Số lượng</p>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-2 py-1 text-gray-500"><Minus size={12} /></button>
                <span className="px-3 text-sm">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="px-2 py-1 text-gray-500"><Plus size={12} /></button>
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => { onAddToCart(product, qty); onClose(); }}
                className="flex-1 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 text-sm font-medium py-2 rounded-lg"
              >
                Thêm vào giỏ hàng
              </button>
              <button
                onClick={() => { onAddToCart(product, qty); onClose(); }}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-2 rounded-lg"
              >
                Mua ngay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
