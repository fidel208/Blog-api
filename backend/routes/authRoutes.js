import express from "express";
import { login, register } from "../controllers/authController.js";
import { verifyAdmin } from "../middleware/authMiddleware.js"; // Import protection

const router = express.Router();

router.post("/login", login);

// 💡 Only authorized logged-in admins can hit this endpoint to create accounts now!
router.post("/register", verifyAdmin, register);

export default router;
