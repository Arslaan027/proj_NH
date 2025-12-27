const { query } = require("../Config/db");
const { bcrypter } = require("../UtilityFunction/bcrypter");

class adminService {
  static async findAdmin(admin_id) {
    const sql = `SELECT * FROM admin_info WHERE admin_id = ?`;
    try {
      const existingAdmin = await query(sql, [admin_id]);
      return existingAdmin;
    } catch (error) {
      console.error("Error during findAdmin Runtime:", error);
      return [];
    }
  }

  // New method: find admin by email
  static async findAdminByEmail(email) {
    const sql = `SELECT * FROM admin_info WHERE email = ?`;
    try {
      const existingAdmin = await query(sql, [email]);
      return existingAdmin;
    } catch (error) {
      console.error("Error during findAdminByEmail Runtime:", error);
      return [];
    }
  }

  static async createAdmin(adminInfo) {
    const { admin_id, admin_name, email, password } = adminInfo;
    const sql = `INSERT INTO admin_info (admin_id, admin_name, email, password) VALUES (?, ?, ?, ?)`;

    try {
      const hashedPassword = await bcrypter(password);
      const result = await query(sql, [
        admin_id,
        admin_name,
        email,
        hashedPassword,
      ]);
      return result;
    } catch (error) {
      console.error("Error during createAdmin Runtime:", error);
      return null;
    }
  }

  static async findAdminByIdOrEmail(identifier) {
    const sql = `SELECT * FROM admin_info WHERE admin_id = ? OR email = ?`;
    try {
      const existingAdmin = await query(sql, [identifier, identifier]);
      return existingAdmin;
    } catch (error) {
      console.error("Error during findAdminByIdOrEmail Runtime:", error);
      return [];
    }
  }
}

module.exports = adminService;
