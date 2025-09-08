// src/pages/Login.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e) => {
  e.preventDefault();
  try {
    console.log("Submitting:", form);   // 🔍 check what’s inside form
    await login(form);
    nav("/");
  } catch (err) {
    alert(err?.response?.data?.message || "Login failed");
  }
};


  return (
    <form onSubmit={onSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow mt-6">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <input type="email" placeholder="Email" required
        value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})}
        className="w-full border p-2 mb-3" />
      <input type="password" placeholder="Password" required
        value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})}
        className="w-full border p-2 mb-3" />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
    </form>
  );
}
