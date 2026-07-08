import { Search, Heart, Bell, ShoppingCart, Store, LogIn, LogOut } from "lucide-react";

export default function Header({
  cartCount,
  search,
  onSearchChange,
  onSearchSubmit,
  onLogoClick,
  onCartClick,
  cartButtonRef,
  wishlistCount,
  onWishlistClick,
  wishlistButtonRef,
  unreadCount,
  onNotificationsClick,
  notificationsButtonRef,
  isLoggedIn,
  userName,
  onLoginClick,
  onLogout,
}) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2 shrink-0 hover:opacity-80 transition-opacity"
          aria-label="Về trang chủ"
        >
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <Store size={18} />
          </div>
          <span className="font-bold text-lg text-gray-900 hidden sm:block">My Store</span>
        </button>

        <form
          onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
          className="flex-1 flex max-w-2xl"
        >
          <div className="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-l-lg px-3">
            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm kiếm sản phẩm..."
              className="bg-transparent flex-1 py-2 text-sm outline-none text-gray-700 placeholder:text-gray-400"
            />
          </div>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 transition-colors px-4 rounded-r-lg text-white">
            <Search size={16} />
          </button>
        </form>

        <div className="flex items-center gap-4 shrink-0 text-gray-500">
          <button
            ref={wishlistButtonRef}
            onClick={onWishlistClick}
            className="relative hover:text-indigo-600 transition-colors hidden sm:block"
            aria-label="Yêu thích"
          >
            <Heart size={19} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            ref={notificationsButtonRef}
            onClick={onNotificationsClick}
            className="relative hover:text-indigo-600 transition-colors hidden sm:block"
            aria-label="Thông báo"
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            ref={cartButtonRef}
            onClick={onCartClick}
            className="relative hover:text-indigo-600 transition-colors"
            aria-label="Giỏ hàng"
          >
            <ShoppingCart size={20} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <div className="h-6 w-px bg-gray-200 hidden md:block" />

          {isLoggedIn ? (
            <div className="hidden md:flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
                {userName?.slice(0, 2).toUpperCase() || "NA"}
              </span>
              <span className="text-sm font-medium text-gray-700 max-w-[110px] truncate">
                {userName}
              </span>
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors px-2 py-1.5"
                aria-label="Đăng xuất"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="hidden md:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition-colors text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm shadow-indigo-200"
            >
              <LogIn size={16} />
              Đăng nhập
            </button>
          )}
        </div>
      </div>
    </header>
  );
}