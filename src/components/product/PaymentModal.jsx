import { useState } from "react";
import { X, CreditCard, Wallet, Landmark, Truck, CheckCircle2, Loader2 } from "lucide-react";

const fmt = (n) => n.toLocaleString("vi-VN") + " đ";

const METHODS = [
  { id: "card", label: "Thẻ tín dụng / ghi nợ", icon: CreditCard },
  { id: "ewallet", label: "Ví điện tử (Momo/ZaloPay)", icon: Wallet },
  { id: "bank", label: "Chuyển khoản ngân hàng", icon: Landmark },
  { id: "cod", label: "Thanh toán khi nhận hàng (COD)", icon: Truck },
];

export default function PaymentModal({ items, onClose }) {
  const [method, setMethod] = useState("card");
  const [step, setStep] = useState("select"); // select | processing | success
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const shipping = subtotal > 0 && subtotal < 5000000 ? 30000 : 0;
  const total = subtotal + shipping;

  const handlePay = (e) => {
    e.preventDefault();
    setStep("processing");
    setTimeout(() => setStep("success"), 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40" onClick={step === "select" ? onClose : undefined} aria-hidden="true" />

      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">
            {step === "success" ? "Thanh toán thành công" : "Thanh toán (demo)"}
          </h3>
          {step !== "processing" && (
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600" aria-label="Đóng">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="p-5">
          {step === "select" && (
            <form onSubmit={handlePay}>
              <div className="flex justify-between text-sm text-gray-500 mb-4">
                <span>Tổng thanh toán</span>
                <span className="font-semibold text-gray-900">{fmt(total)}</span>
              </div>

              <div className="space-y-2 mb-4">
                {METHODS.map(({ id, label, icon: Icon }) => (
                  <label
                    key={id}
                    className={`flex items-center gap-3 border rounded-lg px-3 py-2.5 cursor-pointer transition-colors ${
                      method === id ? "border-indigo-500 bg-indigo-50" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={id}
                      checked={method === id}
                      onChange={() => setMethod(id)}
                      className="accent-indigo-600"
                    />
                    <Icon size={18} className="text-gray-500 shrink-0" />
                    <span className="text-sm text-gray-700">{label}</span>
                  </label>
                ))}
              </div>

              {method === "card" && (
                <div className="space-y-2 mb-4">
                  <input
                    required
                    placeholder="Số thẻ (demo: 4242 4242 4242 4242)"
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400"
                  />
                  <input
                    required
                    placeholder="Tên chủ thẻ"
                    value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400"
                  />
                  <div className="flex gap-2">
                    <input
                      required
                      placeholder="MM/YY"
                      value={card.expiry}
                      onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                      className="w-1/2 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400"
                    />
                    <input
                      required
                      placeholder="CVV"
                      value={card.cvv}
                      onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                      className="w-1/2 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400"
                    />
                  </div>
                </div>
              )}

              {method === "ewallet" && (
                <div className="mb-4 text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                  Bạn sẽ được chuyển đến ứng dụng ví điện tử để xác nhận thanh toán (demo).
                </div>
              )}

              {method === "bank" && (
                <div className="mb-4 text-sm text-gray-500 bg-gray-50 rounded-lg p-3 space-y-1">
                  <p>Ngân hàng: <span className="text-gray-700 font-medium">Demo Bank</span></p>
                  <p>Số tài khoản: <span className="text-gray-700 font-medium">0123 456 789</span></p>
                  <p>Nội dung: <span className="text-gray-700 font-medium">Thanh toan don hang</span></p>
                </div>
              )}

              {method === "cod" && (
                <div className="mb-4 text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                  Bạn sẽ thanh toán bằng tiền mặt khi nhận được hàng.
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
              >
                Xác nhận thanh toán {fmt(total)}
              </button>
            </form>
          )}

          {step === "processing" && (
            <div className="flex flex-col items-center justify-center py-10 gap-3 text-gray-500">
              <Loader2 size={32} className="animate-spin text-indigo-600" />
              <p className="text-sm">Đang xử lý thanh toán...</p>
            </div>
          )}

          {step === "success" && (
            <div className="flex flex-col items-center justify-center py-8 gap-3 text-center">
              <CheckCircle2 size={44} className="text-emerald-500" />
              <p className="font-medium text-gray-900">Đặt hàng thành công!</p>
              <p className="text-sm text-gray-500">
                Đơn hàng trị giá {fmt(total)} của bạn đã được ghi nhận (demo).
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 px-5 rounded-lg transition-colors"
              >
                Đóng
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}