const { query } = require("../Config/db");

class UserJobApplicationsServices {
  // Add a job application
  static async addApplication({ JobId, UserId, Status }) {
    const sql = `
      INSERT INTO job_applications (JobId, UserId, ApplicationDate, Status)
      VALUES (?, ?, NOW(), ?)
    `;
    return query(sql, [JobId, UserId, Status || "Pending"]);
  }

  // Get all applications
  static async getAllApplications(limit = 50, offset = 0) {
    const sql = `
      SELECT * 
      FROM job_applications
      ORDER BY ApplicationDate DESC
      LIMIT ? OFFSET ?
    `;
    return query(sql, [limit, offset]);
  }

  // Get applications by user
  static async getApplicationsByUser(UserId) {
    const sql = `
      SELECT * 
      FROM job_applications
      WHERE UserId = ?
      ORDER BY ApplicationDate DESC
    `;
    return query(sql, [UserId]);
  }

// Get applications by job with full user details
static async getApplicationsByJob(JobId) {
  const sql = `
    SELECT ja.id, ja.JobId, ja.ApplicationDate, ja.Status,
           u.UserId, u.Name, u.Email, u.PhoneNumber, u.Resume, u.JobProfile, u.yearOfExp, u.createdAt
    FROM job_applications ja
    JOIN user_job_seeker u ON ja.UserId = u.UserId
    WHERE ja.JobId = ?
    ORDER BY ja.ApplicationDate DESC
  `;
  return query(sql, [JobId]);
}



  // Update application status
  static async updateApplicationStatus(id, Status) {
    const sql = `
      UPDATE job_applications
      SET Status = ?
      WHERE id = ?
    `;
    return query(sql, [Status, id]);
  }

  // Delete application
  static async deleteApplication(id) {
    const sql = `
      DELETE FROM job_applications
      WHERE id = ?
    `;
    return query(sql, [id]);
  }
}

module.exports = UserJobApplicationsServices;
