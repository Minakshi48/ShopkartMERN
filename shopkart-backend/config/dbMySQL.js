// shopkart-backend/config/dbMySQL.js
import mysql from "mysql2";

// Create a connection pool
const db = await mysql.createPool({
  host: "localhost",   // your MySQL host
  user: "root",        // your MySQL username
  password: "root123",        // your MySQL password (if you set one, put it here)
  database: "ecommerce_db", // the database you created
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test the connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
  } else {
    console.log("✅ MySQL connected!");
    connection.release();
  }
});

export default db;
