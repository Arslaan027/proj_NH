const { query } = require("../Config/db");

class JobCompanyServices {
  static async addJob(jobData) {
    const sql = `
      INSERT INTO job_company_details 
      (JobId, JobTitle, JobLocation, PayRate, JobType, Description, SkillSetNeeded, IsActive, WorkMode, CompanyName, CompanyLocation, IsBlackListed, PostersName, PostersContactNumber, PostersContactEmail, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const createdAt = new Date(); // current timestamp

    const values = [
      jobData.JobId,
      jobData.JobTitle,
      jobData.JobLocation,
      jobData.PayRate,
      jobData.JobType,
      jobData.Description,
      jobData.SkillSetNeeded,
      jobData.IsActive ?? false,
      jobData.WorkMode,
      jobData.CompanyName,
      jobData.CompanyLocation,
      jobData.IsBlackListed ?? false,
      jobData.PostersName,
      jobData.PostersContactNumber,
      jobData.PostersContactEmail,
      createdAt,
    ];

    return query(sql, values);
  }

  //==> Get all jobs
  static async getAllJobs() {
    return query(
      "SELECT * FROM job_company_details WHERE IsDeleted=false ORDER BY id DESC"
    );
  }

  //==> Get jobs by active status
  static async getJobsByStatus(isActive) {
    return query(
      "SELECT * FROM job_company_details WHERE IsActive = ? AND
       IsDeleted=false ORDER BY id DESC",
      [isActive]
    );
  }

  //==> Filter jobs
  static async filterJobs(filters) {
    let sql = "SELECT * FROM job_company_details WHERE 1=1";
    const values = [];

    if (filters.companyName) {
      sql += " AND CompanyName LIKE ?";
      values.push(`%${filters.companyName}%`);
    }
    if (filters.location) {
      sql += " AND JobLocation LIKE ?";
      values.push(`%${filters.location}%`);
    }
    if (filters.title) {
      sql += " AND JobTitle LIKE ?";
      values.push(`%${filters.title}%`);
    }

    sql += " ORDER BY id DESC";

    return query(sql, values);
  }

  static async activateJob(JobId) {
    const sql =
      "UPDATE job_company_details SET IsActive = true WHERE JobId = ?";
    return query(sql, [JobId]);
  }

    static async deactivateJob(JobId) {
    const sql =
      "UPDATE job_company_details SET IsActive = false WHERE JobId = ?";
    return query(sql, [JobId]);
  }

  static async updateJob(JobId, jobData) {
    const fields = [];
    const values = [];

    for (let key in jobData) {
      fields.push(`${key} = ?`);
      values.push(jobData[key]);
    }

    if (fields.length === 0) return;

    const sql = `UPDATE job_company_details SET ${fields.join(
      ", "
    )} WHERE JobId = ?`;
    values.push(JobId);

    return query(sql, values);
  }

  static async softDeleteJob(JobId) {
    const sql =
      "UPDATE job_company_details SET IsDeleted = true WHERE JobId = ?";
    return query(sql, [JobId]);
  }

  static async restoreJob(JobId) {
    const sql =
      "UPDATE job_company_details SET IsDeleted = false WHERE JobId = ?";
    return query(sql, [JobId]);
  }

  //==> Get all companies where IsDeleted = false, unique
  static async getAllCompanies() {
    const sql = `
      SELECT 
      JobId,
        CompanyName,
        MAX(CompanyLocation) AS CompanyLocation,
        MAX(IsBlackListed) AS IsBlackListed,
        MAX(PostersName) AS PostersName,
        MAX(PostersContactEmail) AS PostersContactEmail,
        MAX(PostersContactNumber) AS PostersContactNumber
      FROM job_company_details
      WHERE IsDeleted = false
      GROUP BY CompanyName
      ORDER BY CompanyName ASC;
  `;
    return query(sql);
  }
  //==> Update blacklist status for all entries of a company
  static async updateBlacklistStatus(companyName, status) {
    const sql = `
      UPDATE job_company_details
      SET IsBlackListed = ?
      WHERE CompanyName = ? AND IsDeleted = false
    `;
    return query(sql, [status, companyName]);
  }

  // ==> Get unique job locations
  static async getUniqueJobLocations() {
    const sql = `
      SELECT DISTINCT JobLocation 
      FROM job_company_details 
      WHERE IsDeleted = false AND JobLocation IS NOT NULL AND JobLocation <> ''
      ORDER BY JobLocation ASC
    `;
    return query(sql);
  }
}

module.exports = JobCompanyServices;
