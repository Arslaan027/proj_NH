const { query } = require("../Config/db");

class FeaturingCandidatesService {
  // Add new candidate
  static async addCandidate(data) {
    const {
      first_name,
      last_name,
      email,
      phone,
      location,
      current_role,
      experience,
      desired_role,
      desired_salary,
      availability,
      resume_url,
      cover_letter,
      linkedin_url,
      portfolio_url,
      agree_to_terms,
      agree_to_contact,
    } = data;

    const sql = `
    INSERT INTO featuring_candidates (
        first_name, last_name, email, phone, location, \`current_role\`, experience,
        desired_role, desired_salary, availability, resume_url, cover_letter,
        linkedin_url, portfolio_url, agree_to_terms, agree_to_contact, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;

    return query(sql, [
    first_name,
    last_name,
    email,
    phone,
    location,
    current_role,
    experience,
    desired_role,
    desired_salary,
    availability,
    resume_url,
    cover_letter || null,
    linkedin_url || null,
    portfolio_url || null,
    agree_to_terms ? 1 : 0,
    agree_to_contact ? 1 : 0,
    ]);
  }

  // Get all candidates
  static async getAllCandidates(limit = 50, offset = 0) {
    const sql = `
      SELECT * 
      FROM featuring_candidates
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;
    return query(sql, [limit, offset]);
  }

  // Get candidate by ID
  static async getCandidateById(id) {
    const sql = `SELECT * FROM featuring_candidates WHERE id = ?`;
    return query(sql, [id]);
  }

// Update candidate
static async updateCandidate(id, data) {
  const fields = [];
  const values = [];

  for (const [key, value] of Object.entries(data)) {
    fields.push(`\`${key}\` = ?`); // wrap column names in backticks
    values.push(value);
  }

  const sql = `UPDATE featuring_candidates SET ${fields.join(", ")}, \`updated_at\` = NOW() WHERE id = ?`;
  values.push(id);

  return query(sql, values);
}


  // Delete candidate
  static async deleteCandidate(id) {
    const sql = `DELETE FROM featuring_candidates WHERE id = ?`;
    return query(sql, [id]);
  }
}

module.exports = FeaturingCandidatesService;
