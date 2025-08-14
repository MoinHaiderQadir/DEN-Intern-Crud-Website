// server/controllers/itemController.js
import Item from "../models/Item.js";

// GET all items
export async function getItems(req, res) {
  const items = await Item.find().sort({ createdAt: -1 });
  res.json(items);
}

// GET single item
export async function getItem(req, res) {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
}

// CREATE item
export async function createItem(req, res) {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });
  const item = await Item.create({ title, description });
  res.status(201).json(item);
}

// UPDATE item
export async function updateItem(req, res) {
  const { title, description } = req.body;
  const item = await Item.findByIdAndUpdate(
    req.params.id,
    { title, description },
    { new: true }
  );
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
}

// DELETE item
export async function deleteItem(req, res) {
  const item = await Item.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.status(204).send();
}
