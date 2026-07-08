import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, onAddToCart, onQuickView, isWishlisted, onToggleWishlist }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="font-medium">Không tìm thấy sản phẩm phù hợp</p>
        <p className="text-sm mt-1">Hãy thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm</p>
      </div>
    );
  }
  return (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))" }}
    >
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onAddToCart={onAddToCart}
          onQuickView={onQuickView}
          isWishlisted={isWishlisted(p.id)}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
}