const { query } = require("../Config/db");

class NotificationServices {
  // ✅ Create a new notification
  static async createNotification(category, message) {
    const sql = `INSERT INTO notifications (category, message) VALUES (?, ?)`;
    await query(sql, [category, message]);
  }

  // ✅ Get all notifications
  static async getAllNotifications() {
    const sql = `SELECT * FROM notifications ORDER BY created_at DESC`;
    const rows = await query(sql);
    return rows;
  }

  // ✅ Mark as read
  static async markAsRead(id) {
    const sql = `UPDATE notifications SET is_read = TRUE WHERE id = ?`;
    await query(sql, [id]);
  }

  // ✅ Delete a notification
  static async deleteNotification(id) {
    const sql = `DELETE FROM notifications WHERE id = ?`;
    await query(sql, [id]);
  }
}

module.exports = NotificationServices;
