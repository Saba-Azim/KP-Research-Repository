import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../server.js";
import dotenv from "dotenv";
dotenv.config();

// ✅ Register Scientist
export const register = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required." });

  // Check if email exists
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error." });
    if (results.length > 0)
      return res.status(400).json({ message: "Email already registered." });

    const hashedPassword = bcrypt.hashSync(password, 10);
    db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
      (err) => {
        if (err) return res.status(500).json({ message: "DB error." });
        res.status(201).json({ message: "Registration successful!" });
      }
    );
  });
};

// ✅ Login Scientist
export const login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error." });
    if (results.length === 0)
      return res.status(404).json({ message: "User not found." });

    const user = results[0];
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials." });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      message: "Login successful",
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  });
};
