const { StatusCodes } = require("http-status-codes");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const path = require("path");
const db = require("../models");
const Employee = db.employee;

const loginController = async (req, res) => {
  try {
    const { empId, email, password } = req.body;

    if ((!empId && !email) || !password) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Employee ID or email, and password are required",
      });
    }

    let user;

    if (empId) {
      user = await Employee.findOne({ where: { empId } });
    } else if (email) {
      user = await Employee.findOne({ where: { email } });
    }

    if (!user) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        message: "No user found with the provided credentials",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordCorrect) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        message: "Invalid credentials",
      });
    }
    const tokenPayload = {
      empId: user.empId,
      name: user.firstName,
      fullName: user.fullName,
      role: user.accessRole,
      email: user.email,
      reportingManager: user.reportingManager,
    };

    const token = jwt.sign(tokenPayload, process.env.ACCESS_TOKEN_SECRET, {
      expiresIn: "6h",
    });

    const profilePicPath = path.join(
      __dirname,
      `../EmployeeDocuments/${user.empId}/profilePic-${user.empId}.jpg`
    );

    const profilePicUrl = `/EmployeeDocuments/${user.empId}/profilePic-${user.empId}.jpg`;

    res.status(StatusCodes.OK).json({
      message: "Login successful",
      token,
      empId: user.empId,
      name: user.firstName,
      fullName: user.fullName,
      role: user.accessRole,
      email: user.email,
      profilePicUrl,
    });
  } catch (error) {
    console.error("Login error:", {
      message: error.message,
      stack: error.stack,
    });
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "An error occurred while logging in",
    });
  }
};

module.exports = {
  loginController,
};
