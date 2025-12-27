const db = require("../models");
const bcrypt = require("bcryptjs");
const Employee = db.employee;
const TaskAssignment = db.taskassignment;
const Leave = db.leave;
const Ticketraise = db.ticketraise;
const fs = require("fs");
const path = require("path");
const { StatusCodes } = require("http-status-codes");
const upload = require("../middleware/multerUpload");

//==> Get All the Employee
const getAllEmployee = async (req, res) => {
  try {
    const employees = await Employee.findAll({
      order: [["createdAt", "DESC"]],
      attributes: {
        exclude: [
          "id",
          "createdAt",
          "updatedAt",
          "deletedAt",
          "accessRole",
          "passwordHash",
        ],
      },
    });

    const employeesWithProfilePic = employees.map((employee) => {
      const empId = employee.empId;
      const employeeFolder = path.join(
        __dirname,
        "../EmployeeDocuments",
        empId
      );

      let profilePic = null;

      if (fs.existsSync(employeeFolder)) {
        const files = fs.readdirSync(employeeFolder);
        const profile = files.find((file) =>
          file.startsWith(`profilePic-${empId}`)
        );
        if (profile) {
          profilePic = `/EmployeeDocuments/${empId}/${profile}`;
        }
      }

      return {
        profilePic,
        ...employee.toJSON(),
      };
    });

    res.json(employeesWithProfilePic);
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({ error: "Error fetching employees" });
  }
};

// ==> Get Employee Name by empId
const getEmployeeNameById = async (req, res) => {
  try {
    const { empId } = req.params;

    const employee = await Employee.findOne({
      where: { empId },
      attributes: ["firstName", "lastName"],
    });

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }
    // console.log(employee);
    res.json({ fullName: employee.fullName });
  } catch (error) {
    console.error("Error fetching employee name:", error);
    res.status(500).json({ error: "Error fetching employee name" });
  }
};

const getOneEmployee = async (req, res) => {
  try {
    if (!req.params.empId) {
      return res.status(400).json({ error: "Employee ID is required" });
    }

    const empId = req.params.empId;

    const employee = await Employee.findOne({
      where: { empId },
      include: [
        {
          model: TaskAssignment,
          as: "tasks",
        },
        {
          model: Leave,
          as: "leaves",
        },
        {
          model: Ticketraise,
          as: "raisedByEmployee",
        },
      ],
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Get uploaded documents
    const folderPath = path.join(__dirname, "../EmployeeDocuments", empId);
    let documents = [];

    if (fs.existsSync(folderPath)) {
      documents = fs.readdirSync(folderPath).map((filename) => ({
        fileName: filename,
        url: `/EmployeeDocuments/${empId}/${filename}`,
      }));
    }

    res.json({
      ...employee.toJSON(),
      documents,
    });
  } catch (error) {
    console.error("Error fetching employee:", error);
    res.status(500).json({ error: "Error fetching employee" });
  }
};

//==> Post single Employee to the database
const createEmployee = async (req, res) => {
  try {
    const userRole = req.user.role;
    if (userRole !== "admin" && userRole !== "superadmin") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to perform this action.",
      });
    }

    const {
      empId,
      firstName,
      lastName,
      email,
      password,
      accessRole,
      department,
      designation,
      dateOfJoining,
      contactNumber,
      reportingManager,
      address,
      emergencyContactPerson,
      emergencyContactNumber,
      personalEmail,
      dob,
      highestQualification,
    } = req.body;

    if (
      !empId ||
      !firstName ||
      !email ||
      !password ||
      !accessRole ||
      !contactNumber
    ) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Employee Missing Required Fields." });
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const newEmployee = await Employee.create({
      empId,
      firstName,
      lastName,
      email,
      passwordHash,
      accessRole,
      department,
      designation,
      dateOfJoining,
      contactNumber,
      reportingManager,
      address,
      emergencyContactPerson,
      emergencyContactNumber,
      personalEmail,
      dob,
      highestQualification,
    });

    const employeeDocsPath = path.join(
      __dirname,
      "../EmployeeDocuments",
      empId
    );
    if (!fs.existsSync(employeeDocsPath)) {
      fs.mkdirSync(employeeDocsPath, { recursive: true });
    }

    res
      .status(StatusCodes.CREATED)
      .json({ status: "Success", msg: "Employee Added" });
  } catch (error) {
    console.error("Error creating New Employee:", error);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to add New Employee", message: error.message });
  }
};

//===> get the employee based on the manager to which it reports
const getEmployeeByManagerName = async (req, res) => {
  try {
    if (!req.params.reportingManager) {
      return res.status(400).json({ error: "Manager name is required" });
    }

    const employeesUnderManager = await Employee.findAll({
      where: {
        reportingManager: req.params.reportingManager,
      },
    });

    if (employeesUnderManager.length === 0) {
      return res
        .status(404)
        .json({ message: "No employees found under this manager" });
    }

    res.json(employeesUnderManager);
  } catch (error) {
    console.error("Error fetching employees under manager:", error);
    res.status(500).json({ error: "Error fetching employees under manager" });
  }
};

//===> update individual employee based on thier empId
const updateEmployee = async (req, res) => {
  upload.array("documents", 10)(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    try {
      const userRole = req.user.role;
      if (userRole !== "admin" && userRole !== "superadmin") {
        return res.status(StatusCodes.FORBIDDEN).json({
          error: "You do not have permission to perform this action.",
        });
      }

      const { empId } = req.params;
      if (!empId) {
        return res.status(400).json({ error: "Employee ID is required" });
      }

      const employee = await Employee.findOne({ where: { empId } });
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      const {
        firstName,
        lastName,
        email,
        password,
        accessRole,
        department,
        designation,
        dateOfJoining,
        contactNumber,
        reportingManager,
        address,
        emergencyContactPerson,
        emergencyContactNumber,
        personalEmail,
        dob,
        highestQualification,
      } = req.body;

      const updateData = {
        firstName,
        lastName,
        email,
        accessRole,
        department,
        designation,
        dateOfJoining,
        contactNumber,
        reportingManager,
        address,
        emergencyContactPerson,
        emergencyContactNumber,
        personalEmail,
        dob,
        highestQualification,
      };

      if (password) {
        const saltRounds = 10;
        updateData.passwordHash = await bcrypt.hash(password, saltRounds);
      }

      await employee.update(updateData);

      const uploadPath = path.join(__dirname, "../EmployeeDocuments", empId);
      let uploadedFiles = [];

      if (fs.existsSync(uploadPath)) {
        uploadedFiles = fs.readdirSync(uploadPath).map((file) => ({
          fileName: file,
          url: `/EmployeeDocuments/${empId}/${file}`,
        }));
      }

      res.status(200).json({
        message: "Employee updated successfully",
        employee,
        uploadedFiles,
      });
    } catch (error) {
      console.error("Error updating employee:", error);
      res.status(500).json({ error: "Error updating employee" });
    }
  });
};

//===> Soft Delete so that it can be recovered over time
const deleteEmployee = async (req, res) => {
  try {
    const userRole = req.user.role;
    if (userRole !== "admin" && userRole !== "superadmin") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to perform this action.",
      });
    }

    const employee = await Employee.findOne({
      where: { empId: req.params.empId },
    });
    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    await employee.destroy();
    res.status(200).json({ message: "Employee soft deleted successfully" });
  } catch (error) {
    console.error("Error deleting Employee:", error);
    res.status(500).json({ error: "Failed to delete Employee" });
  }
};

//===> Restore soft Deleted Employees
const restoreEmployee = async (req, res) => {
  try {
    const userRole = req.user.role;
    if (userRole !== "admin" && userRole !== "superadmin") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to perform this action.",
      });
    }

    const data = await Employee.restore({ where: { empId: req.params.empId } });
    res.status(200).json({ data });
  } catch (error) {
    console.error("Error restoring employee:", error);
    res.status(500).json({ error: "Failed to restore employee" });
  }
};

module.exports = {
  getAllEmployee,
  getOneEmployee,
  createEmployee,
  getEmployeeByManagerName,
  updateEmployee,
  deleteEmployee,
  restoreEmployee,
  getEmployeeNameById,
};
