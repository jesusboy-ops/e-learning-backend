const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");
const Course = require("../models/Course");

// Get student progress
router.get("/progress", protect, async (req,res)=>{
  const user = await User.findById(req.user._id).populate("enrolledCourses");
  res.json({
    enrolledCourses: user.enrolledCourses,
    completedLessons: user.completedLessons
  });
});

module.exports = router;
