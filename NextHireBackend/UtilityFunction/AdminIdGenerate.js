exports.generateAdminId = function () {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";

  let letterPart = "";
  let numberPart = "";

  for (let i = 0; i < 4; i++) {
    letterPart += letters.charAt(Math.floor(Math.random() * letters.length));
    numberPart += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }

  return letterPart + numberPart;
};
