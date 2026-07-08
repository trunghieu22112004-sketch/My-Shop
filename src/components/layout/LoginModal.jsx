import { useState } from "react";
import { X, Mail, Lock, User as UserIcon, Loader2, Store } from "lucide-react";

export default function LoginModal({ onClose, onLoginSuccess }) {
  const [mode, setMode] = useState("login"); // login | register | forgot
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [errorMsg, setErrorMsg] = useState("");

  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStatus, setForgotStatus] = useState("idle"); // idle | loading | sent | error
  const [forgotError, setForgotError] = useState("");

  const switchMode = (next) => {
    setMode(next);
    setStatus("idle");
    setErrorMsg("");
    setForgotStatus("idle");
    setForgotError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    // Demo-only auth: simulates a network call. Swap this for a real API call
    // (see services/api.js for the pattern already used elsewhere in this app).
    setTimeout(() => {
      if (!form.email.includes("@") || form.password.length < 4) {
        setStatus("error");
        setErrorMsg("Email hoặc mật khẩu không hợp lệ (mật khẩu tối thiểu 4 ký tự).");
        return;
      }
      onLoginSuccess({
        name: mode === "register" ? form.name || form.email.split("@")[0] : form.email.split("@")[0],
        email: form.email,
      });
    }, 900);
  };

  // Mock "forgot password" flow — swap the setTimeout body for a real
  // POST /api/auth/forgot-password call later; keep the same states
  // (loading / sent / error) so the JSX below doesn't need to change.
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotStatus("loading");
    setForgotError("");

    setTimeout(() => {
      if (!forgotEmail.includes("@")) {
        setForgotStatus("error");
        setForgotError("Vui lòng nhập một địa chỉ email hợp lệ.");
        return;
      }
      setForgotStatus("sent");
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />

      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 px-6 pt-6 pb-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-indigo-100 hover:text-white transition-colors"
            aria-label="Đóng"
          >
            <X size={20} />
          </button>
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-3">
            <Store size={20} />
          </div>
          <h2 className="text-lg font-bold">
            {mode === "login" && "Chào mừng trở lại"}
            {mode === "register" && "Tạo tài khoản mới"}
            {mode === "forgot" && "Khôi phục mật khẩu"}
          </h2>
          <p className="text-indigo-100 text-sm mt-1">
            {mode === "login" && "Đăng nhập để tiếp tục mua sắm"}
            {mode === "register" && "Chỉ mất chưa đến một phút"}
            {mode === "forgot" && "Nhập email để nhận liên kết đặt lại mật khẩu"}
          </p>
        </div>

        {/* Tab switcher */}
        {mode !== "forgot" && (
        <div className="flex px-6 -mt-5 relative z-10">
          <div className="flex w-full bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            <button
              type="button"
              onClick={() => switchMode("login")}
              className={`flex-1 text-sm font-semibold py-2 rounded-lg transition-colors ${
                mode === "login" ? "bg-indigo-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => switchMode("register")}
              className={`flex-1 text-sm font-semibold py-2 rounded-lg transition-colors ${
                mode === "register" ? "bg-indigo-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Đăng ký
            </button>
          </div>
        </div>
        )}

        {mode === "forgot" ? (
          <form onSubmit={handleForgotSubmit} className="p-6 pt-6 space-y-4">
            {forgotStatus === "sent" ? (
              <div className="text-center py-2 space-y-3">
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Đã gửi email!</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Chúng tôi đã gửi liên kết đặt lại mật khẩu tới <span className="font-medium text-gray-700">{forgotEmail}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="text-sm text-indigo-600 font-medium hover:underline pt-1"
                >
                  Quay lại đăng nhập
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-600">Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      required
                      type="email"
                      placeholder="ban@email.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-shadow"
                    />
                  </div>
                </div>

                {forgotStatus === "error" && (
                  <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                    {forgotError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={forgotStatus === "loading"}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
                >
                  {forgotStatus === "loading" && <Loader2 size={16} className="animate-spin" />}
                  Gửi liên kết đặt lại
                </button>

                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="w-full text-center text-xs text-gray-500 hover:text-gray-700 pt-1"
                >
                  Quay lại đăng nhập
                </button>
              </>
            )}
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 pt-5 space-y-4">
          {mode === "register" && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-600">Họ tên</label>
              <div className="relative">
                <UserIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  placeholder="Nguyễn Văn A"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-shadow"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-600">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                required
                type="email"
                placeholder="ban@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-shadow"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-gray-600">Mật khẩu</label>
              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => switchMode("forgot")}
                  className="text-xs text-indigo-600 hover:underline font-medium"
                >
                  Quên mật khẩu?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                required
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-shadow"
              />
            </div>
          </div>

          {status === "error" && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
          >
            {status === "loading" && <Loader2 size={16} className="animate-spin" />}
            {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
          </button>

          <p className="text-center text-[11px] text-gray-400 pt-1">
            Bằng việc tiếp tục, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của chúng tôi.
          </p>
        </form>
        )}
      </div>
    </div>
  );
}