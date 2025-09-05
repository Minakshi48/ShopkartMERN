// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartWishlistContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <nav className="bg-white border-b p-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">ShopKart</Link>

        <div className="flex items-center gap-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>

          {/* Show admin only if role is admin */}
          {user?.role === "admin" && (
            <Link to="/admin" className="hover:underline">Admin</Link>
          )}

          {user ? (
            <>
              {/* Cart */}
              <Link to="/cart" className="relative">
                🛒
                {cart.length > 0 && (
                  <span className="ml-1 bg-red-500 text-white rounded-full px-2 text-xs">{cart.length}</span>
                )}
              </Link>

              {/* Profile dropdown */}
              <div className="relative">
                <button
                  onClick={() => setOpen((s) => !s)}
                  className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center"
                >
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </button>
                {open && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow py-2">
                    <div className="px-4 py-2 font-semibold">{user?.name}</div>
                    <div className="px-4 py-2 text-sm text-gray-600">{user?.email}</div>
                    <hr />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded">Login</Link>
              <Link to="/signup" className="px-3 py-1 bg-green-600 text-white rounded">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
