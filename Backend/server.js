// server.js

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./Config/db.js";
import authRoutes from "./routes/auth.js"; // ✅ Routes (login + update)

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect MongoDB
connectDB();

// ✅ Mount routes (changed to /api/auth)
app.use("/api/auth", authRoutes); // Now endpoint: /api/auth/login

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


