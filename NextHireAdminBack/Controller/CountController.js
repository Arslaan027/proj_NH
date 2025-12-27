const db = require("../models");
const Employee = db.employee;
const Leave = db.leave;
const { Op, fn, col, literal } = require("sequelize");
const dayjs = require("dayjs");

// Count total employees
const countEmployees = async (req, res) => {
  try {
    const totalEmployees = await Employee.count();
    res.status(200).json({ total: totalEmployees });
  } catch (error) {
    console.error("Error counting employees:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get all pending leaves and their count
const getPendingLeaves = async (req, res) => {
  try {
    const pendingLeaves = await Leave.findAll({
      where: { status: "pending" },
    });

    res.status(200).json({
      totalPending: pendingLeaves.length,
      leaves: pendingLeaves,
    });
  } catch (error) {
    console.error("Error fetching pending leaves:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get all interns (designation includes "Intern")
const getInterns = async (req, res) => {
  try {
    const interns = await Employee.findAll({
      where: {
        designation: {
          [Op.like]: "%Intern%",
        },
      },
    });

    res.status(200).json({
      totalInterns: interns.length,
      interns: interns,
    });
  } catch (error) {
    console.error("Error fetching interns:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Count employees by department
const countByDepartment = async (req, res) => {
  try {
    const departmentCounts = await Employee.findAll({
      attributes: ["department", [fn("COUNT", col("id")), "count"]],
      group: ["department"],
    });

    // Format the response
    const formatted = departmentCounts.map((item) => ({
      department: item.department,
      count: parseInt(item.dataValues.count),
    }));

    res.status(200).json({
      data: formatted,
    });
  } catch (error) {
    console.error("Error counting employees by department:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Hiring per month for last 12 months (MySQL compatible)
const hiringPerMonth = async (req, res) => {
  try {
    const now = dayjs();
    const twelveMonthsAgo = now.subtract(11, "month").startOf("month").toDate();
    const currentMonthEnd = now.endOf("month").toDate();

    const hiringData = await Employee.findAll({
      attributes: [
        [fn("DATE_FORMAT", col("dateOfJoining"), "%b"), "month"],
        [fn("YEAR", col("dateOfJoining")), "year"],
        [fn("COUNT", col("id")), "count"],
      ],
      where: {
        dateOfJoining: {
          [Op.between]: [twelveMonthsAgo, currentMonthEnd],
        },
      },
      group: [
        fn("YEAR", col("dateOfJoining")),
        fn("MONTH", col("dateOfJoining")),
      ],
      order: [
        [fn("YEAR", col("dateOfJoining")), "ASC"],
        [fn("MONTH", col("dateOfJoining")), "ASC"],
      ],
      raw: true,
    });

    // Initialize last 12 months with 0 counts
    const result = {};
    for (let i = 0; i < 12; i++) {
      const date = now.subtract(11 - i, "month");
      const key = date.format("MMM");
      result[key] = 0;
    }

    // Fill real data
    hiringData.forEach((item) => {
      result[item.month] = parseInt(item.count);
    });

    // Format final output
    const response = Object.entries(result).map(([month, count]) => ({
      month,
      count,
    }));

    res.status(200).json({ data: response });
  } catch (error) {
    console.error("Error fetching hiring per month:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  countEmployees,
  getPendingLeaves,
  getInterns,
  countByDepartment,
  hiringPerMonth,
};
