const express = require("express");
const { login } = require("../controller/loginController");

const router = express.Router();

// POST route for user login with email and password validation
router.post("/login", login);

module.exports = router;
