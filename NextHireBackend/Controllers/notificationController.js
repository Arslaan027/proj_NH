const asyncHandler = require("../UtilityFunction/asyncHandler");
const NotificationServices = require("../QueryClasses/NotificationServices");

// ✅ Create a new notification
const createNotification = asyncHandler(async (req, res) => {
  const { category, message } = req.body;
  await NotificationServices.createNotification(category, message);
  res.status(201).json({ success: true, message: "Notification created successfully" });
});

// ✅ Get all notifications
const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await NotificationServices.getAllNotifications();
  res.status(200).json({ success: true, data: notifications });
});

// ✅ Mark as read
const markAsRead = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await NotificationServices.markAsRead(id);
  res.status(200).json({ success: true, message: "Notification marked as read" });
});

// ✅ Delete a notification
const deleteNotification = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await NotificationServices.deleteNotification(id);
  res.status(200).json({ success: true, message: "Notification deleted successfully" });
});

module.exports = { createNotification, getNotifications, markAsRead, deleteNotification };
