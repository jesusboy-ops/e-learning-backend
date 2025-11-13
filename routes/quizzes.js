const express = require("express");
const router = express.Router();
const Quiz = require("../models/Quiz");
const { protect, teacher } = require("../middleware/authMiddleware");

// Get quiz for lesson
router.get("/:lessonId", protect, async (req,res)=>{
  const quiz = await Quiz.findOne({ lesson:req.params.lessonId });
  if(!quiz) return res.status(404).json({ message:"Quiz not found" });
  res.json(quiz);
});

// Create quiz (teacher)
router.post("/", protect, teacher, async (req,res)=>{
  const quiz = new Quiz(req.body);
  await quiz.save();
  res.json(quiz);
});

module.exports = router;
