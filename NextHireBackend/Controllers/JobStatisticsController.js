const asyncHandler = require("../UtilityFunction/asyncHandler");
const JobStatisticsServices = require("../QueryClasses/JobStatisticsServices");

//==> Count total jobs
const countTotalJobs = asyncHandler(async (req, res) => {
  const totalJobs = await JobStatisticsServices.countTotalJobs();
  res.status(200).json({ success: true, totalJobs });
});

//==> Count blacklisted companies
const countBlacklistedCompanies = asyncHandler(async (req, res) => {
  const totalBlacklisted =
    await JobStatisticsServices.countBlacklistedCompanies();
  res.status(200).json({ success: true, totalBlacklisted });
});

//==> Count active jobs
const countActiveJobs = asyncHandler(async (req, res) => {
  const totalActive = await JobStatisticsServices.countActiveJobs();
  res.status(200).json({ success: true, totalActive });
});

//==> Count pending jobs
const countPendingJobs = asyncHandler(async (req, res) => {
  const totalPending = await JobStatisticsServices.countPendingJobs();
  res.status(200).json({ success: true, totalPending });
});

//==> Monthly job frequency
const getMonthlyJobFrequency = asyncHandler(async (req, res) => {
  const monthlyFrequency = await JobStatisticsServices.getMonthlyJobFrequency();
  res.status(200).json({ success: true, monthlyFrequency });
});

//==> Daily job frequency
const getDailyJobFrequency = asyncHandler(async (req, res) => {
  const dailyFrequency = await JobStatisticsServices.getDailyJobFrequency();
  res.status(200).json({ success: true, dailyFrequency });
});

//==> Get all main job statistics in one response
const getJobSummary = asyncHandler(async (req, res) => {
  // Fetch all stats from the service
  const totalJobs = await JobStatisticsServices.countTotalJobs();
  const blacklistedCompanies =
    await JobStatisticsServices.countBlacklistedCompanies();
  const activeJobs = await JobStatisticsServices.countActiveJobs();
  const pendingJobs = await JobStatisticsServices.countPendingJobs();

  res.status(200).json({
    success: true,
    summary: {
      totalJobs,
      blacklistedCompanies,
      activeJobs,
      pendingJobs,
    },
  });
});

module.exports = {
  countTotalJobs,
  countBlacklistedCompanies,
  countActiveJobs,
  countPendingJobs,
  getMonthlyJobFrequency,
  getDailyJobFrequency,
  getJobSummary,
};
