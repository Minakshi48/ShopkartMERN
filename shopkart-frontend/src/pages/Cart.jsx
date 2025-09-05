// src/pages/Cart.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartWishlistContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { cart, increment, decrement, removeFromCart, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  if (cart.length === 0)
    return (
      <div className="text-center p-20">
        <h2 className="text-2xl">Your cart is empty</h2>
        <Link to="/products" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded">Shop Now</Link>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      <div className="bg-white shadow rounded divide-y">
        {cart.map((item) => (
          <div key={item.productId} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <img src={item.image || "/img/placeholder.png"} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div>
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm text-gray-500">${item.price}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => decrement(item.productId)} className="px-3 py-1 bg-gray-100 rounded">-</button>
              <div className="font-semibold">{item.quantity}</div>
              <button onClick={() => increment(item.productId)} className="px-3 py-1 bg-gray-100 rounded">+</button>
            </div>

            <div className="text-right">
              <div className="font-bold">${(item.price * item.quantity).toFixed(2)}</div>
              <button onClick={() => removeFromCart(item.productId)} className="text-sm text-red-600 mt-2">Remove</button>
            </div>
          </div>
        ))}
        <div className="flex justify-between items-center p-4">
          <div>
            <div className="text-sm text-gray-500">Total</div>
            <div className="text-2xl font-bold">${cartTotal.toFixed(2)}</div>
          </div>
          <button
            onClick={() => {
              if (!user) return navigate("/login");
              navigate("/checkout");
            }}
            className="bg-green-600 text-white px-6 py-2 rounded"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
