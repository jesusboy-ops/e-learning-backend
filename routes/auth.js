const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

// Register
router.post("/register", async (req,res)=>{
  const { name,email,password,role } = req.body;
  try{
    let user = await User.findOne({ email });
    if(user) return res.status(400).json({ message: "User already exists" });
    user = new User({ name,email,password,role });
    await user.save();
    const token = jwt.sign({ id:user._id }, process.env.JWT_SECRET, { expiresIn:"7d" });
    res.json({ token, user });
  } catch(err){
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req,res)=>{
  const { email,password } = req.body;
  try{
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ message:"Invalid credentials" });
    const isMatch = await user.matchPassword(password);
    if(!isMatch) return res.status(400).json({ message:"Invalid credentials" });
    const token = jwt.sign({ id:user._id }, process.env.JWT_SECRET, { expiresIn:"7d" });
    res.json({ token, user });
  } catch(err){
    res.status(500).json({ message: err.message });
  }
});

// Get profile
router.get("/profile", protect, async (req,res)=>{
  res.json(req.user);
});

module.exports = router;
