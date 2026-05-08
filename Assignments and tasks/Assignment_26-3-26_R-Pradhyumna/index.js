import express from "express";
import authorRoutes from "./routes/authorRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
const PORT = 5000;

// Middleware to parse incoming JSON payloads (crucial for POST requests)
app.use(express.json());

// Mount the routers to specific base paths
app.use("/api/books", bookRoutes);
app.use("/api/authors", authorRoutes);

// Catch-all for undefined routes (Updated for Express 5 compatibility)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found. Try /api/books or /api/authors",
  });
});

app.listen(PORT, () => {
  console.log(`Bookstore API running on http://localhost:${PORT}`);
});
