// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart_local")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart_local", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.productId === product.id);
      if (exists) {
        return prev.map((p) =>
          p.productId === product.id ? { ...p, quantity: p.quantity + qty } : p
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          image: product.image,
          quantity: qty,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.productId !== productId));
  };

  const increment = (productId) =>
    setCart((prev) => prev.map((p) => (p.productId === productId ? { ...p, quantity: p.quantity + 1 } : p)));

  const decrement = (productId) =>
    setCart((prev) =>
      prev
        .map((p) => (p.productId === productId ? { ...p, quantity: p.quantity - 1 } : p))
        .filter((p) => p.quantity > 0)
    );

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const checkout = async (address) => {
    // send order to backend
    if (!user) throw new Error("You must be logged in to checkout");
    const payload = {
      userId: user.id || user._id || user?.id,
      items: cart.map((c) => ({ productId: c.productId, quantity: c.quantity })),
      total: cartTotal,
      address,
    };
    const res = await API.post("/orders", payload);
    // on success clear cart
    setCart([]);
    return res.data;
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, increment, decrement, cartTotal, checkout }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
