// server/models/Item.js
import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
