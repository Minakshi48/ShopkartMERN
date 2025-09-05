// src/pages/Products.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [qParams] = useSearchParams();
  const categoryFromQuery = qParams.get("category") || "All";
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(categoryFromQuery);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await API.get("/products");
        // backend using MySQL returns rows: ensure it's an array
        setProducts(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  useEffect(() => setFilter(categoryFromQuery), [categoryFromQuery]);

  const categories = useMemo(() => ["All", ...new Set(products.map((p) => p.category || "Uncategorized"))], [products]);

  const filtered = products.filter((p) => {
    if (filter && filter !== "All" && p.category !== filter) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (loading) return <div className="p-8 text-center">Loading products...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex gap-4 mb-4">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="border p-2 rounded w-full" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border p-2 rounded">
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-3 text-center text-gray-500">No products found.</div>
        ) : (
          filtered.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </div>
  );
}
