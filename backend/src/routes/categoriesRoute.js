import express from "express";
import {
  createCategory,
  getAllCategories,
} from "../controllers/categoryController.js";

const router = express.Router();
// Import the controller functions
router.post("/add", createCategory);
router.get("/getall", getAllCategories);

export default router;
