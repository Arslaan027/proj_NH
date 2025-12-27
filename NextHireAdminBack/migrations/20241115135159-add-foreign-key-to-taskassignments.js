"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addConstraint("TaskAssignments", {
      fields: ["empId"],
      type: "foreign key",
      name: "TaskAssignments_empId_fk",
      references: {
        table: "Employees",
        field: "empId",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeConstraint(
      "TaskAssignments",
      "TaskAssignments_empId_fk"
    );
  },
};
