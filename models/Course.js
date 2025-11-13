const mongoose = require("mongoose");

const LessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ["video", "text", "image", "resource"], default: "video" },
  content: { type: String }, // URL, text, or image
  resources: [{ type: mongoose.Schema.Types.ObjectId, ref: "Resource" }]
});

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  lessons: [LessonSchema],
  thumbnail: { type: String },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Course", CourseSchema);
