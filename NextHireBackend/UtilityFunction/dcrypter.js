const bcrypt = require("bcrypt");

exports.dcrypter = async (plainPassword, hashedPassword) => {
  try {
    const passwordMatch = await bcrypt.compare(plainPassword, hashedPassword);

    return passwordMatch;
  } catch (error) {
    console.error("Error is Password Matching:", error);
  }
};
