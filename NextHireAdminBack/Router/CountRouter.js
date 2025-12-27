const express = require("express");
const {
  countEmployees,
  getPendingLeaves,
  getInterns,
  countByDepartment,
  hiringPerMonth,
} = require("../Controller/CountController");
const router = express.Router();

router.get("/totalEmployees", countEmployees);
router.get("/leaves/pending", getPendingLeaves);
router.get("/interns", getInterns);
router.get("/departments/count", countByDepartment);
router.get("/hiring/monthly", hiringPerMonth);

module.exports = router;
