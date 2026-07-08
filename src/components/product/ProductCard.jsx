import { ShoppingCart, Eye, Heart } from "lucide-react";
import Rating from "../ui/Rating.jsx";

const fmt = (n) => n.toLocaleString("vi-VN") + " đ";

export default function ProductCard({ product, onAddToCart, onQuickView, isWishlisted, onToggleWishlist }) {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col h-full">
      {product.discount > 0 && (
        <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          -{product.discount}%
        </span>
      )}
      <button
        onClick={() => onToggleWishlist(product)}
        className={`absolute top-2 right-9 z-10 w-7 h-7 rounded-full bg-white/90 shadow flex items-center justify-center transition-opacity hover:text-red-500 ${
          isWishlisted ? "text-red-500 opacity-100" : "text-gray-500 opacity-0 group-hover:opacity-100"
        }`}
        aria-label="Yêu thích"
      >
        <Heart size={14} className={isWishlisted ? "fill-current" : ""} />
      </button>
      <button
        onClick={() => onQuickView(product)}
        className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 shadow flex items-center justify-center text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-indigo-600"
        aria-label="Xem nhanh"
      >
        <Eye size={14} />
      </button>

      <div
        onClick={() => onQuickView(product)}
        className="aspect-square flex items-center justify-center cursor-pointer"
        style={{ background: `linear-gradient(160deg, ${product.color}22, ${product.color}55)` }}
      >
        <div className="w-20 h-20 rounded-2xl shadow-inner" style={{ background: product.color }} />
      </div>

      <div className="p-3 flex flex-col flex-1">
        <h3
          onClick={() => onQuickView(product)}
          className="text-sm font-medium text-gray-800 line-clamp-2 cursor-pointer hover:text-indigo-600 min-h-[2.5em]"
        >
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2 mt-1 min-h-[1.25rem]">
          <span className="text-indigo-600 font-bold text-sm">{fmt(product.price)}</span>
          {product.oldPrice && (
            <span className="text-gray-400 text-xs line-through">{fmt(product.oldPrice)}</span>
          )}
        </div>
        <Rating value={product.rating} count={product.reviews} />
        <button
          onClick={() => onAddToCart(product, 1)}
          className="mt-auto pt-2 w-full flex items-center justify-center gap-1.5 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-600 text-xs font-medium py-1.5 rounded-lg transition-colors"
        >
          <ShoppingCart size={13} /> Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}