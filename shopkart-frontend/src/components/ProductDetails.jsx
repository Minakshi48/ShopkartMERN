// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import { useCart } from "../context/CartWishlistContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (!product) return <div className="p-8">Product not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      <div className="flex gap-6">
        <img src={product.image || "/img/placeholder.png"} alt={product.name} className="w-1/3 object-cover rounded" />
        <div>
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <p className="mt-2 text-gray-700">{product.description}</p>
          <div className="mt-4 text-2xl font-bold">${product.price}</div>
          <div className="mt-4">
            <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-4 py-2 rounded">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
