// Services/apis.js

// const baseURL = "http://18.171.227.181:3001/api"
const baseURL = "https://api.nexthirerecruitment.co.uk/api";
;
// const baseURL = "http://localhost:3001/api";

/**
 * Submit a new job (existing)
 */
export const submitJob = async (jobData) => {
  try {
    const res = await fetch(`${baseURL}/jcr/job-company-details`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jobData),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

/**
 * Fetch all jobs (existing)
 */
export const getAllJobs = async () => {
  try {
    const res = await fetch(`${baseURL}/jcr/jobs-active`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) throw new Error(`Failed to fetch jobs: ${res.statusText}`);

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

/**
 * ✅ Register a new user
 */
export const registerUser = async (userData, isFormData = false) => {
  try {
    const res = await fetch(`${baseURL}/usr/create`, {
      method: "POST",
      headers: isFormData
        ? {} // Don't set Content-Type for FormData
        : { "Content-Type": "application/json" },
      body: isFormData ? userData : JSON.stringify(userData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.Message || "Registration failed");
    }

    return data; // { Status, Message, UserId (if success) }
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};


/**
 * ✅ Login user
 */
export const loginUser = async (loginData) => {
  try {
    const res = await fetch(`${baseURL}/usr/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });

    const data = await res.json();

    if (!res.ok) {
      // Throw error to handle in modal
      throw new Error(data.Message || "Login failed");
    }

    return data; // { Status, Message, IP, token }
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

export const applyJob = async (applyData) => {
  try {
    const res = await fetch(`${baseURL}/uja/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(applyData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.Message || "Failed to apply for job");
    }

    return data; // Expected response from server
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

/**
 * ✅ Add a new featuring candidate
 */
export const addFeaturingCandidate = async (candidateData, resumeFile) => {
  try {
    const formData = new FormData();

    // Append all candidate fields
    Object.keys(candidateData).forEach((key) => {
      if (candidateData[key] !== undefined && candidateData[key] !== null) {
        formData.append(key, candidateData[key]);
      }
    });

    // Append the file
    if (resumeFile) {
      formData.append("Resume", resumeFile);
    }

    const res = await fetch(`${baseURL}/fcc/`, {
      method: "POST",
      body: formData, // multipart/form-data handled automatically
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to add candidate");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

/**
 * ✅ Fetch all unique job locations
 */
export const getJobLocations = async () => {
  try {
    const res = await fetch(`${baseURL}/jcr/job_locations`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch job locations: ${res.statusText}`);
    }

    const data = await res.json();
    return data; // { success, totalLocations, data: [ "Bangalore", "Delhi", ... ] }
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
