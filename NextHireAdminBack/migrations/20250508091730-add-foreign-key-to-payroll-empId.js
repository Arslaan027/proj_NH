"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Add a foreign key constraint to the Payroll table
    await queryInterface.addConstraint("Payrolls", {
      fields: ["empId"], // The column in the Payroll table
      type: "foreign key",
      name: "fk_payroll_empId", // Name of the foreign key constraint
      references: {
        table: "Employees", // The referenced table
        field: "empId", // The column in the referenced table
      },
      onDelete: "CASCADE", // When the referenced employee is deleted, delete the related payroll records
      onUpdate: "CASCADE", // When the empId in Employees table is updated, update the corresponding empId in Payroll
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Remove the foreign key constraint if we need to rollback
    await queryInterface.removeConstraint("Payroll", "fk_payroll_empId");
  },
};
