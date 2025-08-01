import express from "express";
import {
  createPost,
  deletePost,
  getAllPosts,
  getSinglePost,
  updatePost,
} from "../controllers/postController.js";
import { isAdmin, verifyToken } from "../middleware/authenticate.js";

const router = express.Router();

// Import the controller functions
router.post("/create-post", verifyToken, isAdmin, createPost);
router.get("/get-all", getAllPosts);
router.get("/:id", getSinglePost);
router.put("/:id", verifyToken, isAdmin, updatePost);
router.delete("/:id", verifyToken, isAdmin, deletePost);

export default router;
