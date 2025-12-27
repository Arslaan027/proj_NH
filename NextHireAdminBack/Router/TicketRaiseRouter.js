const express = require("express");
const {
  raiseTicket,
  getAllTickets,
  getTicketByEmpId,
  updateTicketStatus,
} = require("../Controller/TicketRaiseController");
const { authenticateToken } = require("../middleware/RoleAuthController");

const router = express.Router();

router.post("/raiseTicket", authenticateToken, raiseTicket);
router.get("/raiseTicket", authenticateToken, getAllTickets);
router.get("/raiseTicket/:raisedBy", authenticateToken, getTicketByEmpId);
router.put("/tickets/:id/status", authenticateToken, updateTicketStatus);

module.exports = router;
