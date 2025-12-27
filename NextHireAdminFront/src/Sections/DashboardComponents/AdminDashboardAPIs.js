// src/api/dashboardStats.js

const BASE_URL = "https://api.nexthirerecruitment.co.uk/api";

// 🔹 1. Total Jobs
export const fetchTotalJobs = async () => {
  const res = await fetch(`${BASE_URL}/count/total`);
  const data = await res.json();
  return data;
};

// 🔹 2. BlackListed Company
export const fetchBlackListedCompany = async () => {
  const res = await fetch(`${BASE_URL}/count/blacklisted`);
  const data = await res.json();
  return data;
};

// 🔹 3. Active Jobs
export const fetchActiveJobs = async () => {
  const res = await fetch(`${BASE_URL}/count/active`);
  const data = await res.json();
  return data;
};

// 🔹 4. Pending Jobs
export const fetchPendingJobs = async () => {
  const res = await fetch(`${BASE_URL}/count/pending`);
  const data = await res.json();
  return data;
};

export const fetchMonthlyFrequencyJobs = async () => {
  const res = await fetch(`${BASE_URL}/frequency/monthly`);
  const data = await res.json();
  return data.monthlyFrequency || [];
};

// 🔹 6. Monthly Frequency Job
export const fetchDailyFrequencyJobs = async () => {
  const res = await fetch(`${BASE_URL}/frequency/daily`);
  const data = await res.json();
  return data.data;
};

// 🔹 7. RosePie
export const fetchSummary = async () => {
  const res = await fetch(`${BASE_URL}/summary`);
  const data = await res.json();
  return data.summary;
};

// 🔹 8. pending Jobs
export const fetchPendingJobList = async () => {
  const res = await fetch(`${BASE_URL}/jcr/jobs-inactive`);
  const data = await res.json();
  return data;
};

// 🔹 8. Axctive Jobs
export const fetchActiveJobList = async () => {
  const res = await fetch(`${BASE_URL}/jcr/jobs-active`);
  const data = await res.json();
  return data;
};




/* -------------------------------------------------------------------------- */
/*                                Previous API                                */
/* -------------------------------------------------------------------------- */

// src/utils/attendanceUtils.js
export const countAttendance = async (totalEmployees) => {
  const today = new Date();
  const pad = (n) => n.toString().padStart(2, "0");
  const dateStr = `${pad(today.getDate())}/${pad(
    today.getMonth() + 1
  )}/${today.getFullYear()}`;

  const url = `https://api.etimeoffice.com/api/DownloadInOutPunchData?Empcode=ALL&FromDate=${dateStr}&ToDate=${dateStr}`;

  // 🔐 Basic Auth
  const username = "enggenv:HR Dept:hr@enggenv1:true";
  const encodedAuth = btoa(username);

  const res = await fetch(url, {
    headers: {
      Authorization: `Basic ${encodedAuth}`,
    },
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const punchData = await res.json();
  const inOutData = punchData.InOutPunchData || [];

  // ✅ Count present only if INTime is valid
  const presentSet = new Set(
    inOutData
      .filter((row) => row.INTime && row.INTime !== "--:--")
      .map((row) => row.Empcode)
  );

  const presentCount = presentSet.size;
  const absentCount = totalEmployees - presentCount;

  return { presentCount, absentCount };
};

export const getLateEmployeesAfter945 = async () => {
  const today = new Date();
  const pad = (n) => n.toString().padStart(2, "0");
  const dateStr = `${pad(today.getDate())}/${pad(
    today.getMonth() + 1
  )}/${today.getFullYear()}`;

  const url = `https://api.etimeoffice.com/api/DownloadInOutPunchData?Empcode=ALL&FromDate=${dateStr}&ToDate=${dateStr}`;

  // 🔐 Basic Auth
  const username = "enggenv:HR Dept:hr@enggenv1:true";
  const encodedAuth = btoa(username);

  const res = await fetch(url, {
    headers: {
      Authorization: `Basic ${encodedAuth}`,
    },
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const punchData = await res.json();

  const inOutData = punchData.InOutPunchData || [];

  // Filter employees with INTime after 09:45
  const lateEmployees = inOutData.filter((row) => {
    if (row.INTime && row.INTime !== "--:--") {
      const [hour, minute] = row.INTime.split(":").map(Number);
      const totalMinutes = hour * 60 + minute;
      return totalMinutes > 585; // 9:45 AM = 9*60 + 45 = 585
    }
    return false;
  });

  return {
    count: lateEmployees.length,
    data: lateEmployees,
  };
};

export const getEmployeeName = async (empId) => {
  try {
    const response = await fetch(
      `https://api.nexthirerecruitment.co.uk/ESSController/employee-name/${empId}`
    );

    if (!response.ok) {
      console.error("Failed to fetch employee name:", response.status);
      return null;
    }

    const data = await response.json();
    return data.fullName || null;
  } catch (error) {
    console.error("Error fetching employee name:", error);
    return null;
  }
};
