const express = require("express");
const { createProfile, getProfile, updateProfile, deleteProfile } = require("../controller/profileController");
const { protect } = require("../middleware/authMiddleware"); // Import the middleware

const router = express.Router();

// Apply the 'protect' middleware to the routes
router.post("/", protect, createProfile);
router.get("/", protect, getProfile);
router.put("/", protect, updateProfile);
router.delete("/", protect, deleteProfile);

module.exports = router;