require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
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

// Middleware
app.use(cors("*"));
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routers
app.use("/api", require("./Routers/AuthRouter"));
app.use("/api", require("./Routers/JobCompanyRoutes"));
app.use("/api", require("./Routers/JobStatisticsRouter"));
app.use("/api", require("./Routers/UserRoutes"));
app.use("/api", require("./Routers/userJobApplicationsRoutes"));
app.use("/api", require("./Routers/featuringCandidatesRoutes"));
app.use("/api/notifications", require("./Routers/notificationRoutes"));


// Welcome route
app.get("/NextHire", (req, res) => {
  res.send("🎉👋 Welcome to the NextHire Backend Mega Project! 🌟✨");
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
  console.log(`Server is running on http://localhost:${PORT}`);
});
