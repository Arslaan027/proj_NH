"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn("Employees", "accessRole", {
      type: Sequelize.ENUM(
        "employee",
        "manager",
        "hr",
        "admin",
        "superadmin",
        "itadmin" // Adding the new role
      ),
      allowNull: false,
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Revert back to the original ENUM without "itadmin"
    await queryInterface.changeColumn("Employees", "accessRole", {
      type: Sequelize.ENUM(
        "employee",
        "manager",
        "hr",
        "admin",
        "superadmin" // Original roles
      ),
      allowNull: false,
    });
  },
};
