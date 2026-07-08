import { useEffect, useRef } from "react";
import { Trash2, X } from "lucide-react";

const fmt = (n) => n.toLocaleString("vi-VN") + " đ";

export default function CartSummary({ items, onRemove, onCheckout, isOpen, onClose, anchorRef }) {
  const panelRef = useRef(null);

  // Close on click outside the popup (and outside the cart button that opened it)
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

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const shipping = subtotal > 0 && subtotal < 5000000 ? 30000 : 0;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 z-40" aria-hidden="true" />

      {/* Popup panel, anchored near the top-right under the navbar */}
      <div
        ref={panelRef}
        className="fixed top-16 right-4 z-50 w-[90vw] max-w-sm bg-white border border-gray-200 rounded-xl shadow-xl"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h4 className="font-semibold text-gray-900">Giỏ hàng ({items.length})</h4>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600" aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="p-4">
          {items.length === 0 ? (
            <p className="text-sm text-gray-400 py-6 text-center">Giỏ hàng của bạn đang trống</p>
          ) : (
            <>
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {items.map((i) => (
                  <div key={i.product.id} className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg shrink-0" style={{ background: i.product.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-700 truncate">{i.product.name}</p>
                      <p className="text-xs text-gray-400">{fmt(i.product.price)} × {i.qty}</p>
                    </div>
                    <button onClick={() => onRemove(i.product.id)} className="text-gray-300 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 mt-3 pt-3 space-y-1 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Tạm tính</span><span>{fmt(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Phí vận chuyển</span><span>{shipping === 0 ? "Miễn phí" : fmt(shipping)}</span>
                </div>
                <div className="flex justify-between font-semibold text-gray-900 text-base pt-1">
                  <span>Tổng cộng</span><span>{fmt(subtotal + shipping)}</span>
                </div>
              </div>
              <button
                onClick={onCheckout}
                className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
              >
                Xem giỏ hàng
              </button>
              {shipping === 0 && <p className="text-xs text-emerald-600 mt-2 text-center">🎉 Bạn được freeship!</p>}
            </>
          )}
        </div>
      </div>
    </>
  );
}
