import { useEffect, useRef } from "react";
import { X, CheckCheck, Bell } from "lucide-react";

export default function NotificationsPanel({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  isOpen,
  onClose,
  anchorRef,
}) {
  const panelRef = useRef(null);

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
          <h4 className="font-semibold text-gray-900">Thông báo</h4>
          <div className="flex items-center gap-3">
            {notifications.some((n) => !n.read) && (
              <button
                onClick={onMarkAllAsRead}
                className="text-xs text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              >
                <CheckCheck size={13} /> Đánh dấu đã đọc
              </button>
            )}
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600" aria-label="Đóng">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-2">
          {notifications.length === 0 ? (
            <div className="py-8 flex flex-col items-center gap-2 text-gray-400">
              <Bell size={24} />
              <p className="text-sm">Không có thông báo nào</p>
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => onMarkAsRead(n.id)}
                  className={`w-full text-left px-2 py-2.5 rounded-lg flex gap-2 transition-colors ${
                    n.read ? "hover:bg-gray-50" : "bg-indigo-50/60 hover:bg-indigo-50"
                  }`}
                >
                  <span
                    className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                      n.read ? "bg-transparent" : "bg-indigo-600"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{n.title}</p>
                    <p className="text-xs text-gray-500 line-clamp-2">{n.message}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
