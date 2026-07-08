import { useMemo, useRef, useState } from "react";
import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";
import CategoryFilter from "../components/product/CategoryFilter.jsx";
import SortDropdown from "../components/product/SortDropdown.jsx";
import FilterPanel from "../components/product/FilterPanel.jsx";
import ProductGrid from "../components/product/ProductGrid.jsx";
import Pagination from "../components/product/Pagination.jsx";
import CartSummary from "../components/product/CartSummary.jsx";
import ProductModal from "../components/product/ProductModal.jsx";
import WishlistPanel from "../components/product/WishlistPanel.jsx";
import NotificationsPanel from "../components/layout/NotificationsPanel.jsx";
import { useProducts } from "../hooks/useProducts.js";
import { useCart } from "../hooks/useCart.js";
import { useWishlist } from "../hooks/useWishlist.js";
import { useNotifications } from "../hooks/useNotifications.js";
import PaymentModal from "../components/product/PaymentModal.jsx";
import LoginModal from "../components/layout/LoginModal.jsx";

const PAGE_SIZE = 8;

export default function ProductsPage() {
  // --- data fetching (loading / error / success) ---
  const { products, isLoading, error } = useProducts();

  // --- cart state, lives in a hook so logic stays out of JSX ---
  const { items: cart, addToCart, removeFromCart, cartCount } = useCart();

  // --- wishlist (favorites) state ---
  const { items: wishlist, isWishlisted, toggleWishlist, removeFromWishlist, wishlistCount } = useWishlist();

  // --- notifications state ---
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  // --- login modal + current user state ---
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); // { name, email } | null

  // --- filter / sort / search / pagination state ---
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("popular");
  const [filters, setFilters] = useState({ brands: [], maxPrice: 30000000, minRating: 0 });
  const [page, setPage] = useState(1);

  // --- quick-view modal state ---
  const [selectedProduct, setSelectedProduct] = useState(null);

  // --- cart popup state ---
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartButtonRef = useRef(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  // --- wishlist popup state ---
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const wishlistButtonRef = useRef(null);

  // --- notifications popup state ---
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsButtonRef = useRef(null);

  // Derived list: recomputed only when a dependency actually changes (useMemo)
  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.minRating && p.rating < filters.minRating) return false;
      if (appliedSearch && !p.name.toLowerCase().includes(appliedSearch.toLowerCase())) return false;
      return true;
    });
    if (sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "popular") list = [...list].sort((a, b) => b.sold - a.sold);
    return list;
  }, [products, category, filters, sort, appliedSearch]);

  // Called when the logo/store name is clicked — brings the page back
  // to its default "home" view, since this app only has one page.
  const resetToHome = () => {
    setSearch("");
    setAppliedSearch("");
    setCategory("all");
    setSort("popular");
    setFilters({ brands: [], maxPrice: 30000000, minRating: 0 });
    setPage(1);
    setSelectedProduct(null);
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsNotificationsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Header
        cartCount={cartCount}
        search={search}
        onSearchChange={setSearch}
        onSearchSubmit={() => { setAppliedSearch(search); setPage(1); }}
        onLogoClick={resetToHome}
        onCartClick={() => setIsCartOpen((v) => !v)}
        cartButtonRef={cartButtonRef}
        wishlistCount={wishlistCount}
        onWishlistClick={() => setIsWishlistOpen((v) => !v)}
        wishlistButtonRef={wishlistButtonRef}
        unreadCount={unreadCount}
        onNotificationsClick={() => setIsNotificationsOpen((v) => !v)}
        notificationsButtonRef={notificationsButtonRef}
        isLoggedIn={!!currentUser}
        userName={currentUser?.name}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogout={() => setCurrentUser(null)}
      />

      <main className="max-w-7xl mx-auto px-4 py-5">
        <div className="mb-4">
          <CategoryFilter active={category} onChange={(c) => { setCategory(c); setPage(1); }} />
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
            Không tải được sản phẩm: {error}
          </div>
        )}

        {isLoading ? (
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))" }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden animate-pulse">
                <div className="aspect-square bg-gray-100" />
                <div className="p-3 space-y-2">
                  <div className="h-3 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                Hiển thị {pageItems.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{(page - 1) * PAGE_SIZE + pageItems.length} của {filtered.length} sản phẩm
              </p>
              <SortDropdown value={sort} onChange={setSort} />
            </div>

            <div className="flex flex-col xl:flex-row gap-6">
              <FilterPanel filters={filters} onChange={(f) => { setFilters(f); setPage(1); }} />

              <div className="flex-1">
                <ProductGrid
                  products={pageItems}
                  onAddToCart={addToCart}
                  onQuickView={setSelectedProduct}
                  isWishlisted={isWishlisted}
                  onToggleWishlist={toggleWishlist}
                />
                <Pagination page={page} totalPages={totalPages} onChange={setPage} />
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />

      <CartSummary
        items={cart}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          if (!currentUser) {
            setIsLoginOpen(true);
          } else {
            setIsPaymentOpen(true);
          }
        }}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        anchorRef={cartButtonRef}
      />

      <WishlistPanel
        items={wishlist}
        onRemove={removeFromWishlist}
        onAddToCart={addToCart}
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        anchorRef={wishlistButtonRef}
      />

      <NotificationsPanel
        notifications={notifications}
        onMarkAsRead={markAsRead}
        onMarkAllAsRead={markAllAsRead}
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        anchorRef={notificationsButtonRef}
      />

      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={(user) => { setCurrentUser(user); setIsLoginOpen(false); }}
        />
      )}

      {isPaymentOpen && (
        <PaymentModal items={cart} onClose={() => setIsPaymentOpen(false)} />
      )}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          isWishlisted={isWishlisted(selectedProduct.id)}
          onToggleWishlist={toggleWishlist}
        />
      )}
    </div>
  );
}