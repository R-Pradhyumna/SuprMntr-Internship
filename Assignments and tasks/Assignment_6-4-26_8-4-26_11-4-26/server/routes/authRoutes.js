import express from "express";
import { signup, login } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

// A test protected route to verify the token works
router.get("/me", protect, (req, res) => {
  res.status(200).json({ message: "You have access to protected data!" });
});

export default router;
