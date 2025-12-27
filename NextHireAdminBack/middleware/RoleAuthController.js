const jwt = require("jsonwebtoken");
const { StatusCodes } = require("http-status-codes");

const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ error: "Unauthorized, Contact your Admin" });
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(StatusCodes.FORBIDDEN).json({ error: "Invalid token" });
  }
};

module.exports = { authenticateToken };
