const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");
const { protect } = require("../middleware/authMiddleware");

// Get notifications
router.get("/", protect, async (req,res)=>{
  const notifications = await Notification.find({ user:req.user._id });
  res.json(notifications);
});

// Mark as read
router.put("/:id/read", protect, async (req,res)=>{
  const notification = await Notification.findById(req.params.id);
  if(!notification) return res.status(404).json({ message:"Not found" });
  notification.read = true;
  await notification.save();
  res.json(notification);
});

module.exports = router;
