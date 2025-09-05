// shopkart-backend/routes/productRoutes.js
import express from "express";
import db from "../config/dbMySQL.js";

const router = express.Router();

// ✅ GET all products
router.get("/", (req, res) => {
  db.query("SELECT * FROM product", (err, results) => {
    if (err) {
      console.error("Error fetching products:", err);
      return res.status(500).json({ message: "Error fetching products" });
    }
    res.json(results);
  });
});

// ✅ GET single product by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM product WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("Error fetching product:", err);
      return res.status(500).json({ message: "Error fetching product" });
    }
    if (result.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(result[0]);
  });
});

// ✅ POST - add a new product
router.post("/", (req, res) => {
  const { name, description, price, stock, category, image } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name and Price are required" });
  }

  const sql =
    "INSERT INTO product (name, description, price, stock, category, image) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [name, description, price, stock, category, image], (err, result) => {
    if (err) {
      console.error("Error adding product:", err);
      return res.status(500).json({ message: "Error adding product" });
    }
    res.status(201).json({ message: "Product added successfully", productId: result.insertId });
  });
});

// ✅ DELETE product by ID
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM product WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting product:", err);
      return res.status(500).json({ message: "Error deleting product" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  });
});

export default router;
