// src/pages/Signup.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { signup } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(form);
      nav("/");
    } catch (err) {
      alert(err?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <form onSubmit={onSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow mt-6">
      <h2 className="text-xl font-semibold mb-4">Signup</h2>
      <input type="text" placeholder="Name" required
        value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}
        className="w-full border p-2 mb-3" />
      <input type="email" placeholder="Email" required
        value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})}
        className="w-full border p-2 mb-3" />
      <input type="password" placeholder="Password" required
        value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})}
        className="w-full border p-2 mb-3" />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Signup</button>
    </form>
  );
}
