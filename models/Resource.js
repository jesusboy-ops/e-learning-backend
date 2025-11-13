const mongoose = require("mongoose");

const ResourceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["pdf","video","image","code","link"], default: "pdf" },
  url: { type: String, required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  downloads: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Resource", ResourceSchema);
