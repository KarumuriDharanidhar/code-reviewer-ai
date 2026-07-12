require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const reviewRoute = require("./routes/reviewRoute");
const explainRoute = require("./routes/explainRoute");
const optimizeRoute = require("./routes/optimizeRoute");
const runRoute = require("./routes/runRoute");

// NEW
const terminalSocket = require("./socket/terminalSocket");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 CodeSense AI Backend Running",
  });
});

app.use("/api/review", reviewRoute);
app.use("/api/explain", explainRoute);
app.use("/api/optimize", optimizeRoute);
app.use("/api/run", runRoute);

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Attach Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Initialize socket handlers
terminalSocket(io);

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});