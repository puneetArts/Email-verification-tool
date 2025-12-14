// backend/routes/emailRoutes.js

import express from "express";
import { verifyEmail, fetchWeeklyGoodEmails } from "../controllers/emailController.js";

const router = express.Router();

router.post("/verify", verifyEmail);

// New endpoint
router.get("/weekly-good", fetchWeeklyGoodEmails);

export default router;

