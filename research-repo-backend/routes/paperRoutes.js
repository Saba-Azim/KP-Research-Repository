import express from "express";
import {
  upload,
  uploadPaper,
  getPapers,
  getUserPapers,
  updatePaper,
  deletePaper,
  downloadPaper,
} from "../controllers/paperController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getPapers);
router.get("/download/:filename", downloadPaper);

// Protected routes
router.post("/upload", verifyToken, upload.single("file"), uploadPaper);
router.get("/my-papers", verifyToken, getUserPapers);
router.put("/update/:id", verifyToken, updatePaper);
router.delete("/delete/:id", verifyToken, deletePaper);

export default router;
