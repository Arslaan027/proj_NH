const { StatusCodes } = require("http-status-codes");
const db = require("../models");
const TaskAssignment = db.taskassignment;
const Employee = db.employee;

const assignTask = async (req, res) => {
  try {
    const userRole = req.user.role;
    const {
      empId,
      title,
      description,
      priority,
      startDate,
      dueDate,
      comments,
    } = req.body;

    if (userRole !== "manager" && userRole !== "superadmin") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to assign tasks.",
      });
    }

    // Validate required fields
    if (!empId || !title || !priority || !startDate || !dueDate) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error:
          "Missing required fields: empId, title, priority, startDate, or dueDate.",
      });
    }

    // Check if the employee exists using empId
    const employee = await Employee.findOne({ where: { empId } });
    if (!employee) {
      return res.status(StatusCodes.NOT_FOUND).json({
        error: `Employee with ID ${empId} not found.`,
      });
    }

    // Create the task assignment
    const newTask = await TaskAssignment.create({
      title,
      description,
      empId: employee.empId,
      assignedBy: req.user.empId,
      priority,
      startDate,
      dueDate,
      comments,
      status: "pending",
    });

    // Respond with the created task
    res.status(StatusCodes.CREATED).json({
      message: "Task successfully assigned to the employee.",
      task: newTask,
    });
  } catch (error) {
    console.error("Error assigning task:", error.message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to assign the task.",
      details: error.message,
    });
  }
};

//==> Get All the Tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await TaskAssignment.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Error fetching tasks" });
  }
};

// Get a single task based on taskId
const getTask = async (req, res) => {
  try {
    // Find task with associated employee
    const task = await TaskAssignment.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: Employee,
          as: "employee",
        },
      ],
    });

    if (!task) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    console.error("Error fetching task:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Error fetching task",
      details: error.message,
    });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const userRole = req.user.role;
    if (userRole !== "admin" && userRole !== "employee") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to update tasks status.",
      });
    }
    const { id } = req.params;
    const { status } = req.body;

    // Validate required field
    if (!status) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Status field is required." });
    }

    // Validate status value against the enum
    const validStatuses = ["pending", "in progress", "completed", "overdue"];
    if (!validStatuses.includes(status)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: `Invalid status value. Allowed values: ${validStatuses.join(
          ", "
        )}.`,
      });
    }

    // Find the task by ID
    const task = await TaskAssignment.findOne({ where: { id } });
    if (!task) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: `Task with ID ${id} not found.` });
    }

    // Update the status
    task.status = status;
    await task.save();

    res.json({
      message: `Task status updated successfully.`,
      task: {
        id: task.id,
        title: task.title,
        status: task.status,
        updatedAt: task.updatedAt,
      },
    });
  } catch (error) {
    console.error("Error updating task status:", error.message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to update task status.",
      details: error.message,
    });
  }
};

module.exports = {
  assignTask,
  getTask,
  getAllTasks,
  updateTaskStatus,
};
