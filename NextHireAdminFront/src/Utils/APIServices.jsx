export const Base_Url = "https://api.nexthirerecruitment.co.uk/api";

export const loginApi = `${Base_Url}/auth/login`;
export const registerApi = `${Base_Url}/auth/signup`;

//==> GEtting Registered Company
export const fetchRegisteredCompanies = async () => {
  const res = await fetch(`${Base_Url}/jcr/companies_data`);
  const data = await res.json();
  return data;
};

//==> Get Users
export const fetchAllUsers = async () => {
  const res = await fetch(`${Base_Url}/usr/`);
  const data = await res.json();
  console.log(data.Data);
  return data.Data;
};

// Update User
export const updateUser = async (UserId, updatedData) => {
  const res = await fetch(`${Base_Url}/usr/${UserId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });
  const data = await res.json();
  return data;
};

// Delete User
export const deleteUser = async (UserId) => {
  const res = await fetch(`${Base_Url}/usr/${UserId}`, {
    method: "DELETE",
  });
  const data = await res.json();
  return data;
};

// 🔹 9. Blacklist a company
export const blacklistCompany = async (companyName) => {
  const res = await fetch(
    `${Base_Url}/jcr/blacklist/${encodeURIComponent(companyName)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const data = await res.json();
  return data;
};

// 🔹 10. Unblacklist a company
export const unblacklistCompany = async (companyName) => {
  const res = await fetch(
    `${Base_Url}/jcr/unblacklist/${encodeURIComponent(companyName)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const data = await res.json();
  return data;
};

// 🔹 9. Update User Info
export const updateUserInfo = async (userId, updatedData) => {
  try {
    const res = await fetch(`${Base_Url}/usr/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (!res.ok) throw new Error("Failed to update user");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error updating user:", error);
    return { success: false, message: error.message };
  }
};



export const updateCompanyInfo = async (JobId, updatedData) => {
  try {
    const res = await fetch(`${Base_Url}/jcr/update/${JobId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (!res.ok) throw new Error("Failed to update user");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error updating user:", error);
    return { success: false, message: error.message };
  }
};

// 🔹 Delete Job (using PUT)
export const deleteJob = async (JobId) => {
  try {
    const res = await fetch(`${Base_Url}/jcr/delete/${encodeURIComponent(JobId)}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw new Error("Failed to delete job");
    const data = await res.json();
    return data; // Backend should return success message or deleted job info
  } catch (error) {
    console.error("Error deleting job:", error);
    return { success: false, message: error.message };
  }
};

//==> Get Users
export const fetchAllFeaturingCondidates = async () => {
  const res = await fetch(`${Base_Url}/fcc/`);
  const data = await res.json();
  console.log(data.Data);
  return data;
};

// ==> Update Candidate (PUT)
export const updateCandidate = async (id, updatedData) => {
  try {
    const res = await fetch(`${Base_Url}/fcc/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    const data = await res.json();
    console.log("Update Response:", data);
    return data;
  } catch (err) {
    console.error("Error updating candidate:", err);
    return { success: false, error: err.message };
  }
};

// ==> Delete Candidate (DELETE)
export const deleteCandidate = async (id) => {
  try {
    const res = await fetch(`${Base_Url}/fcc/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    console.log("Delete Response:", data);
    return data;
  } catch (err) {
    console.error("Error deleting candidate:", err);
    return { success: false, error: err.message };
  }
};

// ==> Toggle Job Active Status (PUT)
export const toggleJobIsActive = async (jobId, currentStatus) => {
  try {
    const endpoint = currentStatus
      ? `${Base_Url}/jcr/deactive/${jobId}` // if currently active, deactivate
      : `${Base_Url}/jcr/activate/${jobId}`; // if currently inactive, activate

    const res = await fetch(endpoint, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();
    console.log("Toggle IsActive Response:", data);
    return data;
  } catch (err) {
    console.error("Error toggling IsActive:", err);
    return { success: false, error: err.message };
  }
};

// Utils/APIServices.js

export const updateJobInfo = async (jobId, data) => {
  try {
    const response = await fetch(`${Base_Url}/jcr/update/${jobId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      // If the server responds with an error status
      return { success: false, message: result?.message || "Failed to update job info" };
    }

    return result;
  } catch (error) {
    console.error("Error updating job info:", error);
    return { success: false, message: error.message || "Error updating job info" };
  }
};

// Utils/APIServices.js

export const addJob = async (jobData) => {
  try {
    const response = await fetch(`${Base_Url}/jcr/job-company-details`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(jobData),
    });

    const result = await response.json();

    if (!response.ok) {
      // If the server responds with an error status
      return { success: false, message: result?.message || "Failed to add job" };
    }

    return result;
  } catch (error) {
    console.error("Error adding job:", error);
    return { success: false, message: error.message || "Error adding job" };
  }
};

// Get applications by JobId
export const getApplicationsByJob = async (JobId) => {
  try {
    const response = await fetch(`${Base_Url}/uja/job/${JobId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result = await response.json();

    if (!response.ok) {
      return { success: false, message: result?.message || "Failed to fetch applications" };
    }

    return result; // { success: true, data: [...] }
  } catch (error) {
    console.error("Error fetching applications:", error);
    return { success: false, message: error.message || "Error fetching applications" };
  }
};