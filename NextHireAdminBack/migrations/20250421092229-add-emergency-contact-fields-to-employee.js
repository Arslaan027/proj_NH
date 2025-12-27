"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Employees", "emergencyContactPerson", {
      type: Sequelize.STRING(100),
      allowNull: true,
    });

    await queryInterface.addColumn("Employees", "emergencyContactNumber", {
      type: Sequelize.STRING(15),
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Employees", "emergencyContactPerson");
    await queryInterface.removeColumn("Employees", "emergencyContactNumber");
  },
};
