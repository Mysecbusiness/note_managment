const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  content: String
}, { timestamps: true });

module.exports = mongoose.model("Note", NoteSchema);
