"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Add unique constraint to empId
    await queryInterface.addConstraint("Employees", {
      fields: ["empId"],
      type: "unique",
      name: "unique_empId_constraint",
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Remove the unique constraint in case of a rollback
    await queryInterface.removeConstraint(
      "Employees",
      "unique_empId_constraint"
    );
  },
};
