"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Employees", "personalEmail", {
      type: Sequelize.STRING(100),
      allowNull: true,
    });
    await queryInterface.addColumn("Employees", "dob", {
      type: Sequelize.DATEONLY,
      allowNull: true,
    });
    await queryInterface.addColumn("Employees", "highestQualification", {
      type: Sequelize.STRING(100),
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Employees", "personalEmail");
    await queryInterface.removeColumn("Employees", "dob");
    await queryInterface.removeColumn("Employees", "highestQualification");
  },
};
