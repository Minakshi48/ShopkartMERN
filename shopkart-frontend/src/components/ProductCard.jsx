// src/components/ProductCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartWishlistContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <img src={product.image || "/img/placeholder.png"} alt={product.name} className="w-full h-48 object-cover rounded mb-3" />
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-500 flex-1 text-sm mt-2">{product.description}</p>
      <div className="mt-2 flex items-center justify-between">
        <div className="text-lg font-bold">${product.price}</div>
        <div className="flex gap-2">
          <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-3 py-1 rounded">Add</button>
          <Link to={`/product/${product.id}`} className="text-sm text-blue-600">View</Link>
        </div>
      </div>
    </div>
  );
}
