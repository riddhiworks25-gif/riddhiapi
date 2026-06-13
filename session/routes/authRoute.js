const express = require("express");
const { register } = require("../controller/authController");

const router = express.Router();

// POST route for user registration
router.post("/register", register);

module.exports = router;
