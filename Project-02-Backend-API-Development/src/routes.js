const express = require("express");

const router = express.Router();

// Temporary in-memory data for API testing
const users = [];
let nextId = 1;

// GET: Retrieve all users
router.get("/users", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Users retrieved successfully.",
    count: users.length,
    data: users,
  });
});

// POST: Create a new user
router.post("/users", (req, res) => {
  const { name, email } = req.body || {};


  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    !name.trim() ||
    !email.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required and must be valid strings.",
    });
  }

  if (name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Name must contain at least 2 characters.",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  const emailExists = users.some(
    (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
  );

  if (emailExists) {
    return res.status(400).json({
      success: false,
      message: "A user with this email already exists.",
    });
  }

  const newUser = {
    id: nextId++,
    name: name.trim(),
    email: email.trim().toLowerCase(),
  };

  users.push(newUser);

  return res.status(201).json({
    success: true,
    message: "User created successfully.",
    data: newUser,
  });
});

module.exports = router;
