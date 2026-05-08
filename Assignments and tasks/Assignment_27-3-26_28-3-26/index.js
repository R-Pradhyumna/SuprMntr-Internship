import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Essential for POST/PUT req.body parsing

// Mount routers
app.use("/api/tasks", taskRoutes);

// 404 Catch-all (Express 5 safe)
app.use((req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`Server running in on http://localhost:${PORT}`);
});
