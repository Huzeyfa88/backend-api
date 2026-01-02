const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errorHandler = require("./middleware/errorMiddleware"); // added global error handler

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test root route
app.get("/", (req, res) => {
  res.json({ message: "Backend API running" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// Global error handler (must be last)
app.use(errorHandler);

module.exports = app;
