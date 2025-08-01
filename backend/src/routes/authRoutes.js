import express from "express";
import {
  deleteAuth,
  getAllUsers,
  loginAuth,
  registerAuth,
  singleAuth,
  updateAuth,
} from "../controllers/authController.js";
import { isAdmin, verifyToken } from "../middleware/authenticate.js";

const router = express.Router();

// public routes
router.post("/register", registerAuth);
router.post("/login", loginAuth);

// admin routes
router.get("/single/:id", verifyToken, isAdmin, singleAuth);
router.get("/all", verifyToken, isAdmin, getAllUsers);
router.delete("/delete/:id", verifyToken, isAdmin, deleteAuth);
router.put("/update/:id", verifyToken, isAdmin, updateAuth);

// protected routes
router.get("/user-auth", verifyToken, (req, res) => {
  res.status(200).json({ message: "User is authenticated" });
});
router.get("/is-admin", verifyToken, isAdmin, (req, res) => {
  res.status(200).json({ message: "User is an admin" });
});

export default router;
