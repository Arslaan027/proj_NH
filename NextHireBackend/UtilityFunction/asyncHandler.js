const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((error) => {
      console.error("Controller Error:", error);
      res.status(500).json({
        Status: "Failed",
        Message: "Internal Server Error",
        Error: error.message,
      });
    });
  };
};

module.exports = asyncHandler;
