import { useState } from "react";

export function useWishlist() {
  const [items, setItems] = useState([]); // array of product objects

  const isWishlisted = (productId) => items.some((p) => p.id === productId);

  const toggleWishlist = (product) => {
    setItems((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  };

  const removeFromWishlist = (productId) => {
    setItems((prev) => prev.filter((p) => p.id !== productId));
  };

  return { items, isWishlisted, toggleWishlist, removeFromWishlist, wishlistCount: items.length };
}
