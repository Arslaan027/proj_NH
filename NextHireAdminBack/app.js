const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();
const http = require("http");
const socketIO = require("socket.io");
const app = express();
const server = http.createServer(app);

//==> IO Setup
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Store io globally so it can be used in controllers
app.set("io", io);

// Load background scripts (like scheduled leave crediting)
require("./Controller/MonthlyLeaveCredits");

// Middleware
app.use(cors("*"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routers
app.use("/ESSController", require("./Router/EmployeeRouter"));
app.use("/ESSController", require("./Router/ManagerRouter"));
app.use("/ESSController", require("./Router/AuthRouter"));
app.use("/ESSController", require("./Router/LeaveRouter"));
app.use("/ESSController", require("./Router/TicketRaiseRouter"));
app.use("/ESSController", require("./Router/PayrollRouter"));
app.use("/ESSController", require("./Router/notificationRoutes"));
app.use("/ESSController", require("./Router/CountRouter"));

// Welcome route
app.get("/ESSController", (req, res) => {
  res.send("🎉👋 Welcome to the ESS Controller Mega Project! 🌟✨");
});

// Socket.IO Connection
io.on("connection", (socket) => {
  console.log("🔌 New client connected: ", socket.id);

  socket.on("join", (empId) => {
    socket.join(empId);
    console.log(`👤 Employee ${empId} joined room`);
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected: ", socket.id);
  });
});

// Start server
const PORT = process.env.PORT_NUMBER || 3001;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost/${PORT}`);
});
