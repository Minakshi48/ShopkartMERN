import React from "react";

export default function About() {
  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center py-12 px-6">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        About <span className="text-blue-600">ShopSphere</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl text-center mb-10">
        At ShopSphere, we believe shopping should be simple, enjoyable, and
        affordable. Our mission is to bring you the best products from around
        the globe, all in one place. Whether you're looking for trendy fashion,
        cutting-edge gadgets, or essentials for your home, we’ve got you
        covered.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full">
        <div className="bg-gray-50 shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
          <p className="text-gray-600">
            To redefine online shopping by delivering high-quality products with
            an unmatched customer experience.
          </p>
        </div>
        <div className="bg-gray-50 shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold mb-3">Our Values</h3>
          <p className="text-gray-600">
            Integrity, innovation, and customer-first approach drive everything
            we do at ShopSphere.
          </p>
        </div>
      </div>
    </div>
  );
}
