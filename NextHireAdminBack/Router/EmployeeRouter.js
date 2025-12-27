const express = require("express");
const {
  getAllEmployee,
  getOneEmployee,
  createEmployee,
  getEmployeeByManagerName,
  updateEmployee,
  deleteEmployee,
  restoreEmployee,
  getEmployeeNameById,
} = require("../Controller/EmployeeController");
const { authenticateToken } = require("../middleware/RoleAuthController");
const upload = require("../middleware/multerUpload");
const router = express.Router();

router.get("/employees", getAllEmployee);
router.get("/employee-name/:empId", getEmployeeNameById);
router.post(
  "/employees",
  authenticateToken,
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "documents", maxCount: 10 },
  ]),
  createEmployee
);
router.get("/employees/:empId", getOneEmployee);
router.get("/employees/manager/:reportingManager", getEmployeeByManagerName);
router.put("/employees/:empId", authenticateToken, updateEmployee);
router.delete("/employees/:empId", authenticateToken, deleteEmployee);
router.patch("/employees/:empId", authenticateToken, restoreEmployee);

module.exports = router;
