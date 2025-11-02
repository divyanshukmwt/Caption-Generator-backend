const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");

async function registercontroller(req, res) {
  try {
    const { username, password } = req.body;

    // Check if user already exists
    const userExists = await userModel.findOne({ username });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Create user first
    const user = await userModel.create({
      username,
      password: await bcryptjs.hash(password, 10),
    });

    // Then generate token using the new user's id
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    // Set cookie
    res.cookie("token", token);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function logincontroller(req, res) {
  try {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const passwordValid = await bcryptjs.compare(password, user.password);

    if (!passwordValid) {
      return res.status(400).json({
        message: "Password incorrect",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
      message: "User logged in successfully",
      user: {
        username: user.username,
        id: user._id,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

module.exports = {
  registercontroller,
  logincontroller,
};
