import { useEffect, useRef } from "react";
import { Heart, X, ShoppingCart } from "lucide-react";

const fmt = (n) => n.toLocaleString("vi-VN") + " đ";

export default function WishlistPanel({ items, onRemove, onAddToCart, isOpen, onClose, anchorRef }) {
  const panelRef = useRef(null);

  // Close on click outside the popup (and outside the heart button that opened it)
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      if (panelRef.current && panelRef.current.contains(e.target)) return;
      if (anchorRef?.current && anchorRef.current.contains(e.target)) return;
      onClose();
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose, anchorRef]);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-40" aria-hidden="true" />

      <div
        ref={panelRef}
        className="fixed top-16 right-4 z-50 w-[90vw] max-w-sm bg-white border border-gray-200 rounded-xl shadow-xl"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h4 className="font-semibold text-gray-900">Yêu thích ({items.length})</h4>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600" aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="p-4">
          {items.length === 0 ? (
            <p className="text-sm text-gray-400 py-6 text-center">
              Chưa có sản phẩm yêu thích nào
            </p>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {items.map((product) => (
                <div key={product.id} className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg shrink-0" style={{ background: product.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-700 truncate">{product.name}</p>
                    <p className="text-xs text-gray-400">{fmt(product.price)}</p>
                  </div>
                  <button
                    onClick={() => onAddToCart(product, 1)}
                    className="text-gray-300 hover:text-indigo-600"
                    aria-label="Thêm vào giỏ"
                  >
                    <ShoppingCart size={14} />
                  </button>
                  <button
                    onClick={() => onRemove(product.id)}
                    className="text-gray-300 hover:text-red-500"
                    aria-label="Bỏ yêu thích"
                  >
                    <Heart size={14} className="fill-current" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
