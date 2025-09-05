import React from "react";
import { useCartWishlist } from "../context/CartWishlistContext";

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useCartWishlist();

  if (!wishlist.length) return <div className="text-center py-20">No favorites yet.</div>;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {wishlist.map((p) => (
        <div key={p.id} className="bg-white p-4 rounded shadow">
          <img src={p.image || "/img/placeholder.png"} className="w-full h-40 object-cover mb-3" alt={p.name} />
          <div className="font-semibold">{p.name}</div>
          <div className="flex gap-2 mt-3">
            <button onClick={() => addToCart(p)} className="bg-blue-600 text-white px-3 py-1 rounded">Add to cart</button>
            <button onClick={() => toggleWishlist(p)} className="bg-gray-100 px-3 py-1 rounded">Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}
