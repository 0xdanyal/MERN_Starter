import { Router } from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
  registerSchema,
  loginSchema,
} from "../validators/auth.validator.js";

import { authLimiter } from "../middleware/rateLimit.middleware.js";

const router = Router();

// Public routes
router.post("/register", authLimiter, validate(registerSchema), registerUser);
router.post("/login", authLimiter, validate(loginSchema), loginUser);

// Protected routes
router.post("/logout", protect, logoutUser);
router.get("/me", protect, getCurrentUser);

export default router;