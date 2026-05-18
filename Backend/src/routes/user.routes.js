import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.middleware.js";
import { createUploadMiddleware } from "../middleware/upload.js";

const router = express.Router();
const upload = createUploadMiddleware();

// ✅ GET USER PROFILE
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching profile" });
  }
});

// ✅ UPDATE USER PROFILE (and handle image upload)
router.put("/profile", protect, (req, res, next) => {
  // Try to use upload middleware, but catch Cloudinary configuration errors
  upload.single("avatar")(req, res, (err) => {
    if (err) {
      console.error("Upload Middleware Error:", err);
      // If it's a Cloudinary config error, we still want to allow text updates
      if (err.message && (err.message.includes("cloud_name") || err.message.includes("config"))) {
        console.warn("Cloudinary not configured correctly, skipping image upload but continuing with text update.");
        return next();
      }
      return res.status(500).json({ message: "Upload failed", error: err.message });
    }
    next();
  });
}, async (req, res) => {
  try {
    const { name, bio, phone, location, department } = req.body;
    
    // Create update object with only provided fields
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (bio !== undefined) updateData.bio = bio;
    if (phone !== undefined) updateData.phone = phone;
    if (location !== undefined) updateData.location = location;
    if (department !== undefined) updateData.department = department;

    if (req.file) {
      updateData.avatar = req.file.path; // Cloudinary URL
    }

    console.log("Updating user:", req.user.id, "with data:", updateData);

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Profile update failed", error: err.message });
  }
});

// ✅ GET USER SETTINGS (Fixes the 404)
router.get("/settings", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("theme notifications");
    res.json({
      theme: user.theme || "dark",
      notifications: user.notifications || {
        email: true,
        push: true,
        foodNearby: true,
        expiring: true,
        claimed: true,
        achievements: false,
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching settings" });
  }
});

// ✅ UPDATE SETTINGS (PATCH)
router.patch("/settings", protect, async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

// ✅ GET USER'S SCHEDULED PICKUPS
router.get("/my-schedules", protect, async (req, res) => {
  try {
    const Food = (await import("../models/Food.js")).default;
    const schedules = await Food.find({ donor: req.user.id, status: "claimed" })
      .populate("matchedNgo");
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: "Error fetching schedules" });
  }
});

export default router;