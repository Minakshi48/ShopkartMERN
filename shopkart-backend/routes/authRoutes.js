import express from "express";
import bcrypt from "bcryptjs";
import db from "../config/dbMySQL.js";  // Your MySQL connection

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    console.log("Incoming data:", req.body); // debug

    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    const [result] = await db.query(sql, [username, email, hashedPassword]);

    res.status(201).json({ message: "User registered", userId: result.insertId });
  } catch (err) {
    console.error("Register route error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = rows[0];

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({ message: "Login successful", user: { id: user.id, username: user.username, email: user.email } });
  } catch (err) {
    console.error("Login route error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
export default router;
