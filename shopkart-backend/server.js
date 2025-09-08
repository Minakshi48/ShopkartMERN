import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectMongoDB from "./config/dbMongo.js";
import sequelize  from "./config/dbMySQL.js";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";




dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connections
connectMongoDB();  // MongoDB

try {
  await sequelize.authenticate();
    // await db.query("SELECT 1");
  console.log('✅ MySQL connected');
} catch (error) {
  console.error('❌ MySQL connection failed:', error);
}

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
