const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const { protect, teacher } = require("../middleware/authMiddleware");

// Get all courses
router.get("/", async (req,res)=>{
  const courses = await Course.find().populate("teacher","name email");
  res.json(courses);
});

// Get course by ID
router.get("/:id", async (req,res)=>{
  const course = await Course.findById(req.params.id).populate("teacher","name email");
  if(!course) return res.status(404).json({ message:"Course not found" });
  res.json(course);
});

// Create course (teacher/admin)
router.post("/", protect, teacher, async (req,res)=>{
  const course = new Course(req.body);
  await course.save();
  res.json(course);
});

// Update course
router.put("/:id", protect, teacher, async (req,res)=>{
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new:true });
  res.json(course);
});

// Delete course
router.delete("/:id", protect, teacher, async (req,res)=>{
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message:"Course deleted" });
});

module.exports = router;
