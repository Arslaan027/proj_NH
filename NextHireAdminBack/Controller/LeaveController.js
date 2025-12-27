const db = require("../models");
const bcrypt = require("bcryptjs");
const Leave = db.leave;
const { StatusCodes } = require("http-status-codes");
const Employee = db.employee;

//==> Get All the leaves
const getAllLeaves = async (req, res) => {
  try {
    const result = await Leave.findAndCountAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({
      total: result.count,
      leaves: result.rows,
    });
  } catch (error) {
    console.error("Error fetching leaves:", error);
    res.status(500).json({ error: "Error fetching leaves" });
  }
};

//==> Get all leaves for Employee based on empId
const getLeaveByEmpId = async (req, res) => {
  try {
    const { empId } = req.params;

    if (!empId) {
      return res.status(400).json({ error: "Employee ID is required" });
    }

    const leavesOfEmployee = await Leave.findAll({
      where: { empId },
      order: [["createdAt", "DESC"]], // newest first
    });

    if (!leavesOfEmployee || leavesOfEmployee.length === 0) {
      return res.status(404).json({ message: "Employee has no leaves" });
    }

    res.json(leavesOfEmployee);
  } catch (error) {
    console.error("Error fetching leaves:", error);
    res.status(500).json({ error: "Error fetching leaves" });
  }
};

//==> (/EMP001?monthyear=0825)
const getLeaveByEmpIdAndMonthYear = async (req, res) => {
  try {
    const { empId } = req.params;
    const { monthyear } = req.query;

    if (!empId || !monthyear) {
      return res.status(400).json({ error: "Missing parameters" });
    }

    const whereClause = { empId };

    if (monthyear && /^\d{4}$/.test(monthyear)) {
      const month = parseInt(monthyear.slice(0, 2), 10);
      const year = parseInt("20" + monthyear.slice(2), 10);

      if (month < 1 || month > 12) {
        return res.status(400).json({
          error: "Invalid month provided. Format should be MMYY (e.g., 0825).",
        });
      }

      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0, 23, 59, 59, 999);

      whereClause.createdAt = {
        [db.Sequelize.Op.between]: [startDate, endDate],
      };
    }

    const leaves = await Leave.findAll({ where: whereClause });

    if (!leaves || leaves.length === 0) {
      return res
        .status(404)
        .json({ message: "No leaves found for the criteria" });
    }

    // Count leave status-wise
    const statusCounts = {};
    leaves.forEach((leave) => {
      const status = leave.status || "unknown";
      statusCounts[status] = (statusCounts[status] || 0) + 1;
    });

    res.json({
      total: leaves.length,
      counts: statusCounts,
      leaves,
    });
  } catch (error) {
    console.error("Error fetching leaves:", error);
    res.status(500).json({ error: "Error fetching leaves" });
  }
};

//==> Add leaves
const addLeave = async (req, res) => {
  try {
    const { empId, leaveType, startDate, endDate, reason, daysCount } =
      req.body;

    // Validate required fields
    if (!empId || !leaveType || !startDate || !endDate || !daysCount) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error:
          "Missing required fields: empId, leaveType, startDate, endDate, or daysCount.",
      });
    }

    const employee = await Employee.findOne({ where: { empId } });
    if (!employee) {
      return res.status(StatusCodes.NOT_FOUND).json({
        error: `Employee with ID ${empId} not found.`,
      });
    }

    // Create the leave request
    const newLeave = await Leave.create({
      empId: employee.empId,
      leaveType,
      startDate,
      endDate,
      status: "pending",
      reason,
      daysCount,
      requestedAt: new Date(),
    });

    res.status(StatusCodes.CREATED).json({
      message: "Leave request successfully created.",
      leave: newLeave,
    });
  } catch (error) {
    console.error("Error creating leave request:", error.message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to create leave request.",
      details: error.message,
    });
  }
};

//==> Update the leave status (Manager && HR && ADMIN)
const updateLeaveStatus = async (req, res) => {
  try {
    const { leaveId, status, approverComments } = req.body;

    // Validate status
    const validStatuses = ["pending", "approved", "rejected", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error:
          "Invalid status. Valid statuses are: pending, approved, rejected, cancelled.",
      });
    }

    // Fetch leave
    const leave = await Leave.findByPk(leaveId);
    if (!leave) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Leave not found" });
    }

    // Check role
    const allowedRoles = ["manager", "hr", "admin"];
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to update the leave status.",
      });
    }

    // Check if status is already the same
    if (leave.status === status) {
      return res.status(StatusCodes.OK).json({
        message: `Leave is already ${status}. No update required.`,
      });
    }

    // Update leave fields
    leave.status = status;
    leave.approverId = req.user.empId;
    leave.approverComments = approverComments || null;

    if (status === "approved") {
      leave.approvedAt = new Date();
      leave.rejectedAt = null;

      // Deduct leave count if not already done
      if (!leave.leaveCountDeducted) {
        const employee = await Employee.findOne({
          where: { empId: leave.empId },
        });

        if (!employee) {
          return res.status(StatusCodes.NOT_FOUND).json({
            error: `Employee with ID ${leave.empId} not found.`,
          });
        }

        const remainingLeaves = employee.leaveCount ?? 0;
        const requestedDays = leave.daysCount ?? 0;

        // if (remainingLeaves < requestedDays) {
        //   return res.status(StatusCodes.BAD_REQUEST).json({
        //     error: "Insufficient leave balance to approve this leave request.",
        //   });
        // }

        // Deduct leave count and save employee
        const updatedBalance = remainingLeaves - requestedDays;
        await employee.update({ leaveCount: updatedBalance });
        const io = req.app.get("io");

        if (io) {
          io.to(leave.empId.toString()).emit("leaveCountUpdated", {
            empId: leave.empId,
            newLeaveCount: updatedBalance,
          });
        }
        // Mark leave as deducted
        leave.leaveCountDeducted = true;
      }
    } else if (status === "rejected") {
      leave.rejectedAt = new Date();
      leave.approvedAt = null;
    } else if (status === "cancelled") {
      leave.rejectedAt = null;
      leave.approvedAt = null;
    }

    await leave.save();

    res.status(StatusCodes.OK).json({
      message: `Leave status successfully updated to ${status}.`,
      leave,
    });
  } catch (error) {
    console.error("Error updating leave status:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to update leave status.",
      details: error.message,
    });
  }
};

// ==> Get count of leaves grouped by status (year and Month) (query ?monthyear=0525)
const getLeaveCountByStatus = async (req, res) => {
  try {
    const { monthyear } = req.query;

    let whereClause = {};
    if (monthyear && /^\d{4}$/.test(monthyear)) {
      const month = parseInt(monthyear.slice(0, 2), 10);
      const year = parseInt("20" + monthyear.slice(2), 10);

      if (month < 1 || month > 12) {
        return res.status(StatusCodes.BAD_REQUEST).json({
          error:
            "Invalid month provided in monthyear query. Format should be MMYY (e.g., 0825 for Aug 2025).",
        });
      }

      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0, 23, 59, 59, 999);

      whereClause.createdAt = {
        [db.Sequelize.Op.between]: [startDate, endDate],
      };
    }

    const leaveCounts = await Leave.findAll({
      attributes: [
        "status",
        [db.Sequelize.fn("COUNT", db.Sequelize.col("status")), "count"],
      ],
      where: whereClause,
      group: ["status"],
    });

    const result = {};
    leaveCounts.forEach((row) => {
      result[row.status] = parseInt(row.dataValues.count, 10);
    });

    res.status(StatusCodes.OK).json(result);
  } catch (error) {
    console.error("Error counting leaves by status:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to count leaves by status.",
      details: error.message,
    });
  }
};

module.exports = {
  getAllLeaves,
  getLeaveByEmpId,
  addLeave,
  updateLeaveStatus,
  getLeaveCountByStatus,
  getLeaveByEmpIdAndMonthYear,
};
