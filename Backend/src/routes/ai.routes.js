import express from "express";
import { generateUserStories } from "../controllers/ai.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Protect all AI routes
router.use(protect);

router.post("/generate-user-stories", generateUserStories);

export default router;
