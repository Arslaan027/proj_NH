const express = require("express");
const {
  createNotification,
  getNotifications,
  markAsRead,
  deleteNotification,
} = require("../Controllers/notificationController");

const router = express.Router();

router.post("/", createNotification);
router.get("/", getNotifications);
router.put("/read/:id", markAsRead);
router.delete("/:id", deleteNotification);

module.exports = router;
