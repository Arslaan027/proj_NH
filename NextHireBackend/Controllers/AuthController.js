const { query } = require("../Config/db");
const adminService = require("../QueryClasses/AuthQuery");
const asyncHandler = require("../UtilityFunction/asyncHandler");
const { dcrypter } = require("../UtilityFunction/dcrypter");
const jwt = require("jsonwebtoken");
const { generateAdminId } = require("../UtilityFunction/AdminIdGenerate");

exports.adminLogin = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body; // identifier = admin_id or email

  // Find admin by admin_id OR email
  const row = await adminService.findAdminByIdOrEmail(identifier);

  if (row.length === 0) {
    return res.status(400).json({
      status: "Error",
      message: "Admin does not exist",
    });
  }

  const admin = row[0];

  // Match password
  const isPasswordCorrect = await dcrypter(password, admin.password);

  if (!isPasswordCorrect) {
    return res.status(400).json({
      status: "Error",
      message: "Wrong Password",
    });
  }

  // Generate token
  const payload = { adminName: admin.admin_name, admin_id: admin.admin_id };
  const token = jwt.sign(payload, "SECRET_KEY", { expiresIn: "6h" });

  const ip = req.headers["x-real-ip"] || req.ip;

  res.status(200).json({
    status: "Success",
    message: `Login Successful, welcome ${admin.admin_name}`,
    IP: ip,
    token,
  });
});

exports.adminSignup = asyncHandler(async (req, res) => {
  const adminInfo = req.body;

  // Generate random 8-character admin_id
  adminInfo.admin_id = generateAdminId();

  // Check if admin already exists by email only
  const existingAdmin = await adminService.findAdminByEmail(adminInfo.email);
  if (existingAdmin.length > 0) {
    return res
      .status(409)
      .json({ Status: "Conflict", Message: "Admin Already Exists" });
  }

  // Create new admin
  const result = await adminService.createAdmin(adminInfo);

  if (result && result.affectedRows > 0) {
    return res.status(201).json({
      Status: "Success",
      Message: "Admin Created",
      admin_id: adminInfo.admin_id,
    });
  }

  return res
    .status(500)
    .json({ Status: "Error", Message: "Admin Not Created" });
});
