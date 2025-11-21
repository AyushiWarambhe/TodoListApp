const express = require("express")
const router = express.Router()
const Todo = require("../models/Todo.js")

// Get all todos
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const newTodo = new Todo({ text: req.body.text });
    const saved = await newTodo.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: "Failed to create todo" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Not found" });
    todo.text = req.body.text;
    const updated = await todo.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Failed to update" });
  }
});

router.patch("/:id/toggle", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Not found" });
    todo.completed = !todo.completed;
    const updated = await todo.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Failed to toggle" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete" });
  }
});

module.exports = router;