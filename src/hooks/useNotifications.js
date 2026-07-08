import { useState } from "react";

const initialNotifications = [
  {
    id: 1,
    title: "Đơn hàng đã được xác nhận",
    message: "Đơn hàng #10234 của bạn đang được chuẩn bị.",
    time: "5 phút trước",
    read: false,
  },
  {
    id: 2,
    title: "Khuyến mãi hôm nay",
    message: "Giảm giá 20% cho tất cả sản phẩm điện tử.",
    time: "2 giờ trước",
    read: false,
  },
  {
    id: 3,
    title: "Sản phẩm yêu thích giảm giá",
    message: "Một sản phẩm trong danh sách yêu thích của bạn vừa giảm giá.",
    time: "1 ngày trước",
    read: false,
  },
  {
    id: 4,
    title: "Đơn hàng đã giao thành công",
    message: "Đơn hàng #10198 đã được giao. Cảm ơn bạn đã mua sắm!",
    time: "3 ngày trước",
    read: true,
  },
];

export function useNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => setNotifications([]);

  return { notifications, unreadCount, markAsRead, markAllAsRead, clearAll };
}
