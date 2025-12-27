const express = require("express");

const { authenticateToken } = require("../middleware/RoleAuthController");
const {
  getAllLeaves,
  getLeaveByEmpId,
  addLeave,
  updateLeaveStatus,
  getLeaveCountByStatus,
  getLeaveByEmpIdAndMonthYear,
} = require("../Controller/LeaveController");
const router = express.Router();

router.get("/getAllLeaves", getAllLeaves);
router.get("/getLeaveByEmpId/:empId", getLeaveByEmpId);
router.get("/getLeaveByEmpIdwithmonth/:empId", getLeaveByEmpIdAndMonthYear);
router.post("/addLeave", addLeave);
router.put("/leaves/status", authenticateToken, updateLeaveStatus);
router.get("/leaves/counter", getLeaveCountByStatus);

module.exports = router;
