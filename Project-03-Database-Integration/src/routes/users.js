const express = require("express");
const pool = require("../db");

const router = express.Router();

// Validate user input
function validateUser(name, email) {
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return "Name must contain at least 2 characters.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || typeof email !== "string" || !emailPattern.test(email.trim())) {
    return "Please provide a valid email address.";
  }

  return null;
}

// GET all users
router.get("/", async (req, res) => {
  try {
    const [users] = await pool.execute(
      "SELECT id, name, email, created_at FROM users ORDER BY id DESC",
    );

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Fetch users error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve users.",
    });
  }
});

// GET user by ID
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const [users] = await pool.execute(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [id],
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: users[0],
    });
  } catch (error) {
    console.error("Fetch user error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve user.",
    });
  }
});

// POST create user
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    const validationError = validateUser(name, email);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const [result] = await pool.execute(
      "INSERT INTO users (name, email) VALUES (?, ?)",
      [name.trim(), email.trim()],
    );

    const [users] = await pool.execute(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [result.insertId],
    );

    res.status(201).json({
      success: true,
      message: "User created successfully.",
      data: users[0],
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists.",
      });
    }

    console.error("Create user error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to create user.",
    });
  }
});

// PUT update user
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const { name, email } = req.body;
    const validationError = validateUser(name, email);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const [result] = await pool.execute(
      "UPDATE users SET name = ?, email = ? WHERE id = ?",
      [name.trim(), email.trim(), id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const [users] = await pool.execute(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [id],
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully.",
      data: users[0],
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists.",
      });
    }

    console.error("Update user error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update user.",
    });
  }
});

// DELETE user
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const [result] = await pool.execute("DELETE FROM users WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.error("Delete user error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to delete user.",
    });
  }
});

module.exports = router;
