const express = require("express");
const router = express.Router();
const limiter = require("../Middlewares/rateLimiter");
const { adminSignup, adminLogin } = require("../Controllers/AuthController");

router.post("/auth/signup", limiter, adminSignup);

router.post("/auth/login", limiter, adminLogin);

module.exports = router;
