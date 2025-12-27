"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Payrolls", "payrollMonth", {
      type: Sequelize.DATEONLY,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_DATE"), // You can use NULL if preferred
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Payrolls", "payrollMonth");
  },
};
