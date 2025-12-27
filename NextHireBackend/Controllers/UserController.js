const asyncHandler = require("../UtilityFunction/asyncHandler");
const UserQuery = require("../QueryClasses/UserQuery");
const jwt = require("jsonwebtoken");
const NotificationServices = require("../QueryClasses/NotificationServices");

// Create User
// ✅ Create User
// exports.createUser = asyncHandler(async (req, res) => {
//   const userInfo = req.body;

//   try {
//     // 🔍 Check if user already exists by Email
//     const existing = await UserQuery.findUserByEmail(userInfo.Email);
//     if (existing.length > 0) {
//       return res
//         .status(409)
//         .json({ Status: "Conflict", Message: "User Already Exists" });
//     }

//     // 🧩 Create new user
//     const result = await UserQuery.createUser(userInfo);

//     // ✅ Check the inner result for affectedRows
//     if (result && result.result && result.result.affectedRows > 0) {
//       return res.status(201).json({
//         Status: "Success",
//         Message: "User Created",
//         UserId: result.UserId,
//       });
//     }

//     // ❌ If nothing inserted
//     res.status(500).json({ Status: "Error", Message: "User Not Created" });
//   } catch (error) {
//     console.error("Error in createUser:", error);
//     res.status(500).json({
//       Status: "Error",
//       Message: "Internal Server Error",
//       Error: error.message,
//     });
//   }
// });

exports.createUser = asyncHandler(async (req, res) => {
  const userInfo = req.body;

  try {
    const existing = await UserQuery.findUserByEmail(userInfo.Email);
    if (existing.length > 0) {
      return res.status(409).json({ Status: "Conflict", Message: "User Already Exists" });
    }

    if (req.file && req.file.location) {
      userInfo.Resume = req.file.location;
    }

    const result = await UserQuery.createUser(userInfo);

    if (result && result.result && result.result.affectedRows > 0) {
      const io = req.app.get("io");
      const message = `New user registered: ${userInfo.FullName || userInfo.Email}`;

      io.emit("newUser", { message, data: userInfo });
      await NotificationServices.createNotification("User", message);

      return res.status(201).json({
        Status: "Success",
        Message: "User Created",
        UserId: result.UserId,
        Resume: userInfo.Resume || null,
      });
    }

    res.status(500).json({ Status: "Error", Message: "User Not Created" });
  } catch (error) {
    console.error("Error in createUser:", error);
    res.status(500).json({ Status: "Error", Message: "Internal Server Error", Error: error.message });
  }
});


// ✅ Get All Users
exports.getAllUsers = asyncHandler(async (req, res) => {
  try {
    const users = await UserQuery.getAllUsers();
    res.status(200).json({ Status: "Success", Data: users });
  } catch (error) {
    console.error("Error in getAllUsers:", error);
    res.status(500).json({ Status: "Error", Message: "Internal Server Error" });
  }
});

// ✅ Get User By ID
exports.getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserQuery.getUserById(id);
    if (!user || user.length === 0) {
      return res.status(404).json({ Status: "Error", Message: "User Not Found" });
    }
    res.status(200).json({ Status: "Success", Data: user[0] });
  } catch (error) {
    console.error("Error in getUserById:", error);
    res.status(500).json({ Status: "Error", Message: "Internal Server Error" });
  }
});

// ✅ Delete User
exports.deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    const result = await UserQuery.deleteUser(id);
    if (result.affectedRows > 0) {
      res.status(200).json({ Status: "Success", Message: "User Deleted" });
    } else {
      res.status(404).json({ Status: "Error", Message: "User Not Found" });
    }
  } catch (error) {
    console.error("Error in deleteUser:", error);
    res.status(500).json({ Status: "Error", Message: "Internal Server Error" });
  }
});

// User Login
exports.userLogin = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body; // UserId or Email
  const user = await UserQuery.authenticateUser(identifier, password);

  if (!user) {
    return res
      .status(400)
      .json({ Status: "Error", Message: "Invalid credentials" });
  }

  const payload = { UserId: user.UserId, Name: user.Name };
  const token = jwt.sign(payload, "SECRET_KEY", { expiresIn: "6h" });

  const ip = req.headers["x-real-ip"] || req.ip;

  res
    .status(200)
    .json({ Status: "Success", UserId: user.UserId, userName: user.Name, Message: "Login successful", IP: ip, token });
});


// Get all users
exports.getUsers = asyncHandler(async (req, res) => {
  const { limit, offset } = req.query;
  const users = await UserQuery.fetchUsers(
    Number(limit) || 50,
    Number(offset) || 0
  );
  res.status(200).json({ Status: "Success", Data: users });
});

// Update user
exports.updateUser = asyncHandler(async (req, res) => {
  const { UserId } = req.params;
  const updated = await UserQuery.updateUser(UserId, req.body);

  if (updated && updated.affectedRows > 0) {
    return res.status(200).json({ Status: "Success", Message: "User Updated" });
  }
  res.status(400).json({ Status: "Error", Message: "Update Failed" });
});

// Delete user
exports.deleteUser = asyncHandler(async (req, res) => {
  const { UserId } = req.params;
  const deleted = await UserQuery.deleteUser(UserId);

  if (deleted && deleted.affectedRows > 0) {
    return res.status(200).json({ Status: "Success", Message: "User Deleted" });
  }
  res.status(400).json({ Status: "Error", Message: "Delete Failed" });
});
