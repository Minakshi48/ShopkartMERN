// shopkart-backend/config/dbMySQL.js
// import mysql from "mysql2/promise";

// // Create a connection pool
// const db = await mysql.createPool({
//   host: "localhost",   // your MySQL host
//   user: "root",        // your MySQL username
//   password: "root123",        // your MySQL password (if you set one, put it here)
//   database: "ecommerce_db", // the database you created
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
// });

// Test the connection
// db.getConnection((err, connection) => {
//   if (err) {
//     console.error("❌ MySQL connection failed:", err.message);
//   } else {
//     console.log("✅ MySQL connected!");
//     connection.release();
//   }
// });

// export default db;

import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  "ecommerce_db",
  "root",
  "root123",
  {
    host: "localhost",
    dialect: "mysql",
  }
);


// Test the connection
// sequelize.getConnection((err, connection) => {
//   if (err) {
//     console.error("❌ MySQL connection failed:", err.message);
//   } else {
//     console.log("✅ MySQL connected!");
//     connection.release();
//   }
// });

export default sequelize;
