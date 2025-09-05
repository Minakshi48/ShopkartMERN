// src/pages/Admin.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Admin() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Page Title */}
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          👨‍💻 Admin Dashboard
        </h1>

        {/* Admin Card */}
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-700">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-gray-500 mt-1">
            You are logged in as <span className="font-semibold">{user?.role}</span>.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white shadow rounded-lg p-5 hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-blue-600 mb-2">
              📦 Manage Products
            </h3>
            <p className="text-gray-600 text-sm">
              Add, edit, or remove products from your store.
            </p>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Go
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow rounded-lg p-5 hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-green-600 mb-2">
              🛒 View Orders
            </h3>
            <p className="text-gray-600 text-sm">
              Track customer orders and manage deliveries.
            </p>
            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Go
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow rounded-lg p-5 hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-purple-600 mb-2">
              👥 Manage Users
            </h3>
            <p className="text-gray-600 text-sm">
              Control access and manage registered users.
            </p>
            <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
              Go
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
