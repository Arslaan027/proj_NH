const { query } = require("../Config/db");
const { bcrypter } = require("../UtilityFunction/bcrypter");
const { dcrypter } = require("../UtilityFunction/dcrypter");

class UserQuery {
  // Find user by UserId
  static async findUserById(UserId) {
    const sql = `SELECT * FROM user_job_seeker WHERE UserId = ?`;
    try {
      return await query(sql, [UserId]);
    } catch (error) {
      console.error("Error in findUserById:", error);
      return [];
    }
  }

  // Find user by Email
  static async findUserByEmail(email) {
    const sql = `SELECT * FROM user_job_seeker WHERE Email = ?`;
    try {
      return await query(sql, [email]);
    } catch (error) {
      console.error("Error in findUserByEmail:", error);
      return [];
    }
  }

  // Create a new user
static async createUser(userInfo) {
    try {
      const {
        Name,
        Email,
        Password,
        PhoneNumber,
        Location,
        JobProfile,
        Resume,
        yearOfExp,
      } = userInfo;

      // 1️⃣ Validate mandatory fields
      if (!Name || !Email || !Password) {
        throw new Error("Name, Email, and Password are required");
      }

      // 2️⃣ Hash the password securely
      const hashedPassword = await bcrypter(Password);
      if (!hashedPassword) throw new Error("Password hashing failed");

      // 3️⃣ Insert user first (let MySQL generate auto-increment id)
      const insertSql = `
        INSERT INTO user_job_seeker
        (Name, Email, Password, PhoneNumber, Location, JobProfile, Resume, yearOfExp, createdAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
      `;

      const insertResult = await query(insertSql, [
        Name,
        Email,
        hashedPassword,
        PhoneNumber || null,
        Location || null,
        JobProfile || null,
        Resume || null,
        yearOfExp || null,
      ]);

      // 4️⃣ Use the insertId to build a unique UserId
      const newId = insertResult.insertId; // Auto-increment value from DB
      const generatedUserId = `USR${newId.toString().padStart(3, "0")}`;

      // 5️⃣ Update the user record with the generated UserId
      const updateSql = `
        UPDATE user_job_seeker
        SET UserId = ?
        WHERE id = ?
      `;
      await query(updateSql, [generatedUserId, newId]);

      // 6️⃣ Return result
      return { result: insertResult, UserId: generatedUserId };
    } catch (error) {
      console.error("Error in createUser:", error);
      return null;
    }
  }

  // Authenticate user
  static async authenticateUser(identifier, password) {
    const sql = `SELECT * FROM user_job_seeker WHERE UserId = ? OR Email = ?`;
    try {
      const users = await query(sql, [identifier, identifier]);
      if (users.length === 0) return null;

      const user = users[0];
      const isPasswordCorrect = await dcrypter(password, user.Password);
      return isPasswordCorrect ? user : null;
    } catch (error) {
      console.error("Error in authenticateUser:", error);
      return null;
    }
  }

  // Update user
  static async updateUser(UserId, updateData) {
    const fields = [];
    const values = [];

    Object.keys(updateData).forEach((key) => {
      if (key === "Password") return; // Skip password here, handle separately
      fields.push(`${key} = ?`);
      values.push(updateData[key]);
    });

    if (updateData.Password) {
      const hashed = await bcrypter(updateData.Password);
      fields.push(`Password = ?`);
      values.push(hashed);
    }

    const sql = `UPDATE user_job_seeker SET ${fields.join(
      ", "
    )} WHERE UserId = ?`;
    values.push(UserId);

    try {
      return await query(sql, values);
    } catch (error) {
      console.error("Error in updateUser:", error);
      return null;
    }
  }

  // Delete user
  static async deleteUser(UserId) {
    const sql = `DELETE FROM user_job_seeker WHERE UserId = ?`;
    try {
      return await query(sql, [UserId]);
    } catch (error) {
      console.error("Error in deleteUser:", error);
      return null;
    }
  }

  // Fetch all users with optional limit/offset
  static async fetchUsers(limit = 50, offset = 0) {
    const sql = `SELECT * FROM user_job_seeker ORDER BY createdAt DESC LIMIT ? OFFSET ?`;
    try {
      return await query(sql, [limit, offset]);
    } catch (error) {
      console.error("Error in fetchUsers:", error);
      return [];
    }
  }
}

module.exports = UserQuery;
