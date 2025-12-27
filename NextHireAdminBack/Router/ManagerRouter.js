const express = require("express");
const {
  getAllManagers,
  getManagerById,
  getEmployeesByReportingManager,
  getManagerIdsAndNames,
} = require("../Controller/ManagerController");
const { authenticateToken } = require("../middleware/RoleAuthController");
const {
  assignTask,
  getTask,
  getAllTasks,
  updateTaskStatus,
} = require("../Controller/TaskAssignmentController");

const router = express.Router();

router.get("/getAllManagers", getAllManagers);
router.get("/getAllManagers/:empId", getManagerById);
router.post("/assigntask", authenticateToken, assignTask);
router.get("/task/:id", getTask);
router.get("/task", getAllTasks);
router.patch("/tasks/:id/status", authenticateToken, updateTaskStatus);
router.get(
  "/employees/reportingManager/:reportingManagerId",
  getEmployeesByReportingManager
);
router.get("/managers/ids-names", getManagerIdsAndNames);

module.exports = router;
