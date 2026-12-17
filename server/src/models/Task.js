import mongoose from "mongoose";
const schema = new mongoose.Schema({
  title: { type: String, trim: true, required: true }, project: { type: String, trim: true, required: true }, assignee: { type: String, trim: true, required: true }, priority: { type: String, enum: ["Low", "Medium", "High", "Urgent"], default: "Low" }, status: { type: String, enum: ["Backlog", "Todo", "In Progress", "Review", "Done"], default: "Backlog" }, dueDate: { type: Date }, description: { type: String, trim: true, default: "" }
}, { timestamps: true, strict: "throw" });
export default mongoose.model("Task", schema);
