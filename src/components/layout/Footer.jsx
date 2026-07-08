import { Store, Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Store size={16} className="text-indigo-600" />
            <span className="font-bold text-gray-900">My Store</span>
          </div>
          <p className="text-gray-400 text-xs">Mua sắm công nghệ chính hãng, giá tốt mỗi ngày.</p>
        </div>
        <div>
          <p className="font-medium text-gray-800 mb-2">Về chúng tôi</p>
          <ul className="space-y-1 text-gray-400 text-xs">
            <li>Giới thiệu</li><li>Tuyển dụng</li><li>Liên hệ</li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-gray-800 mb-2">Hỗ trợ</p>
          <ul className="space-y-1 text-gray-400 text-xs">
            <li>Trung tâm trợ giúp</li><li>Chính sách đổi trả</li><li>Chính sách bảo mật</li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-gray-800 mb-2">Kết nối</p>
          <div className="flex gap-3 text-gray-400">
            <Facebook size={16} /><Instagram size={16} /><Youtube size={16} />
          </div>
        </div>
      </div>
    </footer>
  );
}
