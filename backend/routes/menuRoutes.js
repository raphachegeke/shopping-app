const express = require("express");
const MenuItem = require("../models/MenuItem");
const router = express.Router();

// Get all
router.get("/", async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

// Add new
router.post("/", async (req, res) => {
  const newItem = new MenuItem(req.body);
  await newItem.save();
  res.json(newItem);
});

// Update
router.put("/:id", async (req, res) => {
  const updated = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// Delete
router.delete("/:id", async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Item deleted" });
});

module.exports = router;
