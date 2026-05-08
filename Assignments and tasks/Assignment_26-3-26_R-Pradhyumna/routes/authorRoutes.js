import express from "express";
import {
  getAllAuthors,
  getAuthorById,
} from "../controllers/authorController.js";

const router = express.Router();

router.get("/", getAllAuthors);
router.get("/:id", getAuthorById);

export default router;
