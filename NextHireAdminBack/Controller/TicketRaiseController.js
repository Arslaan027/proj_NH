const { StatusCodes } = require("http-status-codes");
const db = require("../models");
const Ticketraise = db.ticketraise;
const Employee = db.employee;

// ==> Raise a ticket
const raiseTicket = async (req, res) => {
  try {
    const { title, description, priority, comments } = req.body;

    if (!title || !description || !priority) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "Missing required fields: title, description, or priority.",
      });
    }

    const userId = req.user.empId;

    // Create the ticket
    const newTicket = await Ticketraise.create({
      title,
      description,
      raisedBy: userId,
      priority,
      status: "open",
      comments: comments || null,
      raisedAt: new Date(),
      updatedAt: new Date(),
    });

    res.status(StatusCodes.CREATED).json({
      message: "Ticket raised successfully.",
      ticket: newTicket,
    });
  } catch (error) {
    console.error("Error raising ticket:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to raise the ticket.",
      details: error.message,
    });
  }
};

//==> Get All the ticket
const getAllTickets = async (req, res) => {
  try {
    const userRole = req.user.role;
    if (userRole !== "itadmin" && userRole !== "admin") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to Check Tickets.",
      });
    }
    const ticket = await Ticketraise.findAll({
      order: [["raisedAt", "DESC"]],
    });

    res.json(ticket);
  } catch (error) {
    console.error("Error fetching ticket:", error);
    res.status(500).json({ error: "Error fetching ticket" });
  }
};

//==> Get all ticket for Employee based on empId
const getTicketByEmpId = async (req, res) => {
  try {
    const userRole = req.user.role;
    if (userRole !== "itadmin" && userRole !== "admin") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to Check Tickets.",
      });
    }
    if (!req.params.raisedBy) {
      return res.status(400).json({ error: "Employee ID is required" });
    }

    const ticketsOfEmployee = await Ticketraise.findAll({
      where: { raisedBy: req.params.raisedBy },
    });

    if (!ticketsOfEmployee) {
      return res.status(404).json({ message: "Employee Have no ticket" });
    }

    res.json(ticketsOfEmployee);
  } catch (error) {
    console.error("Error fetching ticket:", error);
    res.status(500).json({ error: "Error fetching ticket" });
  }
};

//===> update ticket status
const updateTicketStatus = async (req, res) => {
  try {
    const userRole = req.user.role;
    if (userRole !== "admin" && userRole !== "itadmin") {
      return res.status(StatusCodes.FORBIDDEN).json({
        error: "You do not have permission to update Ticket status.",
      });
    }

    const { id } = req.params; // Ticket ID from the route parameters
    const { status } = req.body; // New status to update

    // Validate required field
    if (!status) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Status field is required." });
    }

    // Validate status value against the enum
    const validStatuses = [
      "open",
      "in progress",
      "resolved",
      "closed",
      "reopened",
    ];
    if (!validStatuses.includes(status)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: `Invalid status value. Allowed values: ${validStatuses.join(
          ", "
        )}.`,
      });
    }

    // Find the ticket by ID
    const ticket = await Ticketraise.findOne({ where: { id } });
    if (!ticket) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: `Ticket with ID ${id} not found.` });
    }

    // Update the status of the ticket
    ticket.status = status;
    await ticket.save();

    res.json({
      message: `Ticket status updated successfully.`,
      ticket: {
        id: ticket.id,
        title: ticket.title,
        status: ticket.status,
        updatedAt: ticket.updatedAt,
      },
    });
  } catch (error) {
    console.error("Error updating ticket status:", error.message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to update ticket status.",
      details: error.message,
    });
  }
};

module.exports = {
  raiseTicket,
  getAllTickets,
  getTicketByEmpId,
  updateTicketStatus,
};
