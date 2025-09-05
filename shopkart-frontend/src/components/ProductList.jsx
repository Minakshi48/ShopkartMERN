import React from "react";
import { useCart } from "../context/CartContext";

const ProductList = ({ products }) => {
  const { addToCart } = useCart();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-40 object-cover rounded-xl mb-4"
          />
          <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
          <p className="text-gray-600 mb-2">${product.price.toFixed(2)}</p>
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
