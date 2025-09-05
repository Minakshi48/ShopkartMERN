import mysqlConnection from "../config/dbMySQL.js";

export const getOrders = (req, res) => {
  mysqlConnection.query("SELECT * FROM orders", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

export const createOrder = (req, res) => {
  const { userId, productId, quantity } = req.body;
  mysqlConnection.query(
    "INSERT INTO orders (userId, productId, quantity) VALUES (?, ?, ?)",
    [userId, productId, quantity],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Order placed successfully" });
    }
  );
};
