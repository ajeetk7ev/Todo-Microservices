const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const router = express.Router();

const TodoSchema = new mongoose.Schema({
  title: String,
  userId: String
});

const Todo = mongoose.model("Todo", TodoSchema);

// AUTH MIDDLEWARE
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, "SECRET_KEY");
    req.userId = decoded.userId;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// CREATE TODO
router.post("/", authMiddleware, async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    userId: req.userId
  });

  res.status(201).json(todo);
});

// GET TODOS
router.get("/", authMiddleware, async (req, res) => {
  const todos = await Todo.find({ userId: req.userId });
  res.json(todos);
});

module.exports = router;
