const express = require("express");
const {
  createNotification,
  getNotifications,
  markAsRead,
  deleteNotification,
} = require("../Controller/notificationController");
const router = express.Router();

// Create a new notification
router.post("/createNotification", createNotification);
// Get all notifications for a specific employee
router.get("/Notification/:empId", getNotifications);
// Mark a notification as read
router.put("/readNotification/:id", markAsRead);
// Delete a notification
router.delete("/Notification/:id", deleteNotification);

module.exports = router;
