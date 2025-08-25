// src/hooks/useCart.js
import { useState, useEffect } from "react";

export default function useCart() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add item to cart, increase quantity if exists
  const addToCart = (item, canteenName) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          ...item,
          price: Number(item.price),
          quantity: 1,
          canteen: canteenName, // ✅ Use the passed canteen name
          canteenId: item.canteenId // ✅ Also store canteen ID if needed
        },
      ];
    });
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) return removeFromCart(id);
    setCart((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, quantity: Number(quantity) }
          : i
      )
    );
  };

  // Clear cart
  const clearCart = () => setCart([]);

  // Total price with quantity (force numbers)
  const total = cart.reduce(
    (sum, i) => sum + Number(i.price) * Number(i.quantity),
    0
  );

  return { cart, addToCart, removeFromCart, updateQuantity, clearCart, total };
}