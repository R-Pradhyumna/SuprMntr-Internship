import express from "express";
import {
  getAbout,
  getGreeting,
  getHome,
} from "../controllers/messageController.js";

const router = express.Router();

// Define our specific routes
router.get("/", getHome);
router.get("/about", getAbout);
router.get("/greet", getGreeting);

export default router;
