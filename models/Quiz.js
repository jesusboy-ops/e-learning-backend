const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String }],
  answer: { type: String, required: true }
});

const QuizSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  lesson: { type: mongoose.Schema.Types.ObjectId },
  questions: [QuestionSchema],
  takenBy: [{ user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, score: Number }]
}, { timestamps: true });

module.exports = mongoose.model("Quiz", QuizSchema);
