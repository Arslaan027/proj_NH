const jwt = require("jsonwebtoken");

const adminAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "SECRET_KEY");

    // Check if adminName exists
    if (!decoded.adminName) {
      return res
        .status(403)
        .json({ success: false, message: "Unauthorized: adminName missing" });
    }

    // Attach decoded token to request (optional)
    req.admin = decoded;

    next();
  } catch (err) {
    console.error(err);
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

module.exports = adminAuth;
