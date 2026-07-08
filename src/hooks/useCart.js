import { useState } from "react";

export function useCart() {
  const [items, setItems] = useState([]); // [{ product, qty }]

  const addToCart = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const cartCount = items.reduce((sum, i) => sum + i.qty, 0);

  return { items, addToCart, removeFromCart, cartCount };
}
