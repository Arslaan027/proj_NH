const db = require("../models");
const Notification = db.notification;

//==> post http://localhost:3001/ESSController/createNotification
//==> get http://localhost:3001/ESSController/Notification/:empId
//==> put http://localhost:3001/ESSController/readNotification/:id
//==> delete http://localhost:3001/ESSController/Notification/:id

// Create a new notification
const createNotification = async (req, res) => {
  try {
    const { userId, category, empId, message } = req.body;
    const notification = await Notification.create({
      userId,
      category,
      empId,
      message,
      read: false,
    });

    // Emit real-time notification to that employee's room
    const io = req.app.get("io");
    io.to(empId).emit("new-notification", notification);

    res.status(201).json(notification);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create notification" });
  }
};

// Get notifications for an employee
const getNotifications = async (req, res) => {
  try {
    const { empId } = req.params;
    const notifications = await Notification.findAll({
      where: { empId },
      order: [["createdAt", "DESC"]],
    });
    res.status(200).json(notifications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};

// Update the read status of a notification
const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByPk(id);
    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    notification.read = true;
    await notification.save();
    res.status(200).json(notification);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to mark notification as read" });
  }
};

// Delete a notification
const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByPk(id);
    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    await notification.destroy();
    res.status(204).send(); // No content
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete notification" });
  }
};

module.exports = {
  createNotification,
  getNotifications,
  markAsRead,
  deleteNotification,
};
