require("dotenv").config();

const express = require("express");
const pool = require("./db");
const userRoutes = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Project 3 Database Integration API is running.",
  });
});

// Database health check
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "API and MySQL database are connected.",
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "Database connection unavailable.",
    });
  }
});

// User API routes
app.use("/api/users", userRoutes);

// Handle invalid JSON
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body.",
    });
  }

  next(error);
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

// Start server
const server = app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("Database:", process.env.DB_NAME);
});

// Graceful shutdown
async function shutdown() {
  console.log("\nShutting down server...");

  server.close(async () => {
    await pool.end();
    console.log("Database connection pool closed.");
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
