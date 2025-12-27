const express = require("express");
const router = express.Router();
const {
  countTotalJobs,
  countBlacklistedCompanies,
  countActiveJobs,
  countPendingJobs,
  getMonthlyJobFrequency,
  getDailyJobFrequency,
  getJobSummary,
} = require("../Controllers/JobStatisticsController");

router.get("/count/total", countTotalJobs);
router.get("/count/blacklisted", countBlacklistedCompanies);
router.get("/count/active", countActiveJobs);
router.get("/count/pending", countPendingJobs);
router.get("/frequency/monthly", getMonthlyJobFrequency);
router.get("/frequency/daily", getDailyJobFrequency);
router.get("/summary", getJobSummary);

module.exports = router;
