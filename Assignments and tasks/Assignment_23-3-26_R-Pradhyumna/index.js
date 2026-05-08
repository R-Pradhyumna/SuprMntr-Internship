import express from "express";
import { getNotFound } from "./controllers/messageController.js";
import messageRoutes from "./routes/messageRoutes.js";

const app = express();
const PORT = 5000;

// Built-in middleware to parse JSON (best practice to always include)
app.use(express.json());

// Mount our routes
app.use("/", messageRoutes);

// Catch-all for undefined routes
app.use(getNotFound);

// Start the server
app.listen(PORT, () => {
  console.log(`Hello Server is running on http://localhost:${PORT}`);
});
