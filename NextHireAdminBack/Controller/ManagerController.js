const db = require("../models");
const Employee = db.employee;
const { literal } = require("sequelize");

//==> Get all the managers based on accessRole
const getAllManagers = async (req, res) => {
  try {
    const managers = await Employee.findAll({
      where: {
        accessRole: req.body.accessRole,
      },
    });

    if (managers.length === 0) {
      return res.status(404).json({ message: "No managers found" });
    }

    res.json(managers);
  } catch (error) {
    console.error("Error fetching managers:", error);
    res.status(500).json({ error: "Error fetching managers" });
  }
};

//==> Get a single manager by ID
const getManagerById = async (req, res) => {
  try {
    const manager = await Employee.findOne({
      where: {
        empId: req.params.empId,
        accessRole: req.body.accessRole,
      },
    });

    if (!manager) {
      return res.status(404).json({ message: "Manager not found" });
    }

    res.json(manager);
  } catch (error) {
    console.error("Error fetching manager:", error);
    res.status(500).json({ error: "Error fetching manager" });
  }
};

//==> Get all employees by reporting manager ID
const getEmployeesByReportingManager = async (req, res) => {
  try {
    const reportingManagerId = req.params.reportingManagerId;

    const employees = await Employee.findAll({
      where: {
        reportingManager: reportingManagerId,
      },
    });

    if (employees.length === 0) {
      return res
        .status(404)
        .json({ message: "No employees found for this manager" });
    }

    res.json(employees);
  } catch (error) {
    console.error("Error fetching employees by reporting manager:", error);
    res.status(500).json({ error: "Error fetching employees" });
  }
};

//==> Get all managers: return only empId and name as managerName
const getManagerIdsAndNames = async (req, res) => {
  try {
    const accessRole = req.query.accessRole; // ✅ Use query params
    // console.log("Access Role:", accessRole);

    const managers = await Employee.findAll({
      where: {
        accessRole: accessRole,
      },
      attributes: [
        ["empId", "empId"],
        [literal(`CONCAT(firstName, ' ', lastName)`), "managerName"],
      ],
    });

    if (managers.length === 0) {
      return res.status(404).json({ message: "No managers found" });
    }

    res.json(managers);
  } catch (error) {
    console.error("Error fetching manager IDs and names:", error);
    res.status(500).json({ error: "Error fetching manager data" });
  }
};

module.exports = {
  getAllManagers,
  getManagerById,
  getEmployeesByReportingManager,
  getManagerIdsAndNames,
};
