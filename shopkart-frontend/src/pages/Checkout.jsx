// src/pages/Checkout.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartWishlistContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, cartTotal, checkout } = useCart();
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const placeOrder = async () => {
    try {
      setLoading(true);
      await checkout(address);
      alert("Order placed!");
      nav("/products");
    } catch (err) {
      alert(err.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <div className="bg-white p-4 rounded shadow">
        <label className="block mb-2">Shipping Address</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border p-2 rounded mb-4" rows={4} />
        <div className="mb-4">
          <div className="text-sm text-gray-500">Total</div>
          <div className="text-2xl font-bold">${cartTotal.toFixed(2)}</div>
        </div>
        <button onClick={placeOrder} className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>
          {loading ? "Placing..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}
