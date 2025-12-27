const express = require("express");
const {
  getAllEmployeePayroll,
  addSalary,
  updateSalary,
  getIndividualEmployeeSalaries,
  getEmployeeSalaryByMonth,
} = require("../Controller/PayrollController");
const router = express.Router();

router.get("/payroll", getAllEmployeePayroll);
router.post("/add-salary", addSalary);
router.get("/payroll/:empId", getIndividualEmployeeSalaries);
router.get("/payrollMonthly/:empId", getEmployeeSalaryByMonth);
router.put("/payroll/:empId", updateSalary);

module.exports = router;
