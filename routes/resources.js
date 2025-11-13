const express = require("express");
const router = express.Router();
const Resource = require("../models/Resource");
const { protect, teacher } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// Get all resources
router.get("/", async (req,res)=>{
  const resources = await Resource.find().populate("uploadedBy","name");
  res.json(resources);
});

// Upload resource
router.post("/", protect, teacher, upload.single("file"), async (req,res)=>{
  const { name,type } = req.body;
  const resource = new Resource({
    name,
    type,
    url: req.file ? `/uploads/${req.file.filename}` : "",
    uploadedBy: req.user._id
  });
  await resource.save();
  res.json(resource);
});

// Increment download count
router.post("/download/:id", protect, async (req,res)=>{
  const resource = await Resource.findById(req.params.id);
  if(!resource) return res.status(404).json({ message:"Resource not found" });
  resource.downloads += 1;
  await resource.save();
  res.json({ message:"Download counted" });
});

module.exports = router;
