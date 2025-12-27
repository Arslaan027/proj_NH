const express = require("express");
const router = express.Router();
const userController = require("../Controllers/UserController");
const upload = require("../Middlewares/uploadMulter");

// Create a new user
router.post("/usr/create", upload.single("Resume"), userController.createUser);

// User login
router.post("/usr/login", userController.userLogin);

// Get all users (with optional query params: limit & offset)
router.get("/usr/", userController.getUsers);

// Update a user by UserId
router.put("/usr/:UserId", userController.updateUser);

// Delete a user by UserId
router.delete("/usr/:UserId", userController.deleteUser);

module.exports = router;
