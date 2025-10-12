import multer from "multer";
import {db} from "../server.js"; // ✅ Correct import — from db config, not server.js
import path from "path";
import { verifyToken } from "../middleware/authMiddleware.js";

// ✅ Configure Multer Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/papers/"); // Organized folder
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

export const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    const filetypes = /pdf/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(
      path.extname(file.originalname).toLowerCase()
    );
    if (mimetype && extname) return cb(null, true);
    cb(new Error("Only PDF files are allowed!"));
  },
});

// ✅ Upload Research Paper (Protected)
export const uploadPaper = (req, res) => {
  const { title, abstract, year } = req.body;
  const file = req.file;

  if (!file) return res.status(400).json({ message: "PDF file is required." });

  // ✅ Get logged-in user ID from token
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized: No user found in token." });
  }

  const sql =
    "INSERT INTO papers (title, abstract, year, file, user_id) VALUES (?, ?, ?, ?, ?)";
  db.query(
    sql,
    [title, abstract,  year, file.filename, userId],
    (err, result) => {
      if (err) {
        console.error("Database Error:", err);
        return res.status(500).json({ message: "Database error." });
      }
      res.status(201).json({ message: "✅ Paper uploaded successfully!" });
    }
  );
};

// ✅ Get All Papers (for homepage)
export const getPapers = (req, res) => {
  const sql = `
    SELECT p.id, p.title, p.abstract, p.year, p.file, p.created_at, 
           u.name AS author
    FROM papers p
    JOIN users u ON p.user_id = u.id
    ORDER BY p.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Error fetching papers." });
    }
    res.json(results);
  });
};

// ✅ Get Papers Uploaded by Logged-in User
export const getUserPapers = (req, res) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const sql = `
    SELECT p.id, p.title, p.abstract, p.year, p.file AS fileUrl, p.created_at,
           u.name AS author
    FROM papers p
    JOIN users u ON p.user_id = u.id
    WHERE p.user_id = ?
    ORDER BY p.created_at DESC
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Error fetching user papers." });
    }
    res.json(results);
  });
};


// ✅ Update Paper
export const updatePaper = (req, res) => {
  const { id } = req.params;
  const { title, abstract,  year } = req.body;

  const sql =
    "UPDATE papers SET title = ?, abstract = ?, year = ? WHERE id = ?";
  db.query(sql, [title, abstract,  year, id], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Error updating paper." });
    }
    res.json({ message: "✅ Paper updated successfully!" });
  });
};

// ✅ Delete Paper
export const deletePaper = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM papers WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Error deleting paper." });
    }
    res.json({ message: "🗑️ Paper deleted successfully!" });
  });
};

// ✅ Download Paper
export const downloadPaper = (req, res) => {
  const filePath = path.join("uploads/papers", req.params.filename);
  res.download(filePath);
};
