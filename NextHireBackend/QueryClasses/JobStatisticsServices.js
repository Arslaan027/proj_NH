const { query } = require("../Config/db");

class JobStatisticsServices {
  //==> Count total jobs
  static async countTotalJobs() {
    const sql = `SELECT COUNT(*) AS totalJobs FROM job_company_details WHERE IsDeleted = false`;
    const [result] = await query(sql);
    return result.totalJobs;
  }

  //==> Count blacklisted companies
  static async countBlacklistedCompanies() {
    const sql = `
      SELECT COUNT(DISTINCT CompanyName) AS blacklistedCompanies 
      FROM job_company_details 
      WHERE IsBlackListed = true AND IsDeleted = false
    `;
    const [result] = await query(sql);
    return result.blacklistedCompanies;
  }

  //==> Count active jobs
  static async countActiveJobs() {
    const sql = `
      SELECT COUNT(*) AS activeJobs 
      FROM job_company_details 
      WHERE IsActive = true AND IsDeleted = false
    `;
    const [result] = await query(sql);
    return result.activeJobs;
  }

  //==> Count pending jobs (inactive but not deleted)
  static async countPendingJobs() {
    const sql = `
      SELECT COUNT(*) AS pendingJobs 
      FROM job_company_details 
      WHERE IsActive = false AND IsDeleted = false
    `;
    const [result] = await query(sql);
    return result.pendingJobs;
  }

  //==> Job frequency by month
  static async getMonthlyJobFrequency() {
    const sql = `
      SELECT 
        DATE_FORMAT(createdAt, '%Y-%m') AS month,
        COUNT(*) AS jobCount
      FROM job_company_details
      WHERE IsDeleted = false
      GROUP BY month
      ORDER BY month ASC
    `;
    return query(sql);
  }

  //==> Job frequency by day
  static async getDailyJobFrequency() {
    const sql = `
    SELECT 
      DATE_FORMAT(createdAt, '%Y-%m-%d') AS date,
      COUNT(*) AS jobCount
    FROM job_company_details
    WHERE IsDeleted = false
    GROUP BY date
    ORDER BY date ASC
  `;
    return query(sql);
  }
}

module.exports = JobStatisticsServices;
