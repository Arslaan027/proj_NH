const bcrypt = require("bcrypt");

exports.bcrypter = async (password) => {
  try {
    if (!password) throw new Error("Password is required for hashing");

    const salt = await bcrypt.genSalt(10); // Generate salt properly
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
  } catch (error) {
    console.error("Error in bcrypter:", error);
    return null;
  }
};
