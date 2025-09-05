import mysqlConnection from "../config/dbMySQL.js";

export const getProducts = (req, res) => {
  mysqlConnection.query("SELECT * FROM product", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

export const addProduct = (req, res) => {
  const { name, price } = req.body;
  mysqlConnection.query(
    "INSERT INTO product (name, price) VALUES (?, ?)",
    [name, price],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product added successfully" });
    }
  );
};
