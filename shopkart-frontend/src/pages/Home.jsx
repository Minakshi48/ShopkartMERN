import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const categories = [
    { name: "Fashion", image: "/img/fashion.jpg" },
    { name: "Electronics", image: "/img/electronics.jpg" },
    { name: "Accessories", image: "/img/accessories.jpg" },
    { name: "Stationary", image: "/img/stationary.jpg" },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center text-center px-6">
      {/* Hero Section */}
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
        Welcome to <span className="text-blue-600">ShopSphere</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl">
        Discover the latest collections of fashion, gadgets, and more at
        unbeatable prices. Shop smart, live better.
      </p>

      <Link
        to="/products"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition duration-300"
      >
        Shop All Products
      </Link>

      {/* Categories Section */}
      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-6xl w-full">
        {categories.map((cat, i) => (
          <Link
            key={i}
            to={`/products?category=${cat.name}`}
            className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="mx-auto rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold">{cat.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
