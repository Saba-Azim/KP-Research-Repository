import express from "express";
import { uploadPaper } from "../controllers/researchController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Protect this route
router.post("/upload", verifyToken, uploadPaper);

export default router;
