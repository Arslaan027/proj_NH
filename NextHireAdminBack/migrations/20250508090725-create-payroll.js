'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Payrolls', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      empId: {
        type: Sequelize.STRING
      },
      uan: {
        type: Sequelize.STRING
      },
      pfNo: {
        type: Sequelize.STRING
      },
      esiNo: {
        type: Sequelize.STRING
      },
      bankName: {
        type: Sequelize.STRING
      },
      bankAccountNo: {
        type: Sequelize.STRING
      },
      grossWage: {
        type: Sequelize.FLOAT
      },
      totalWorkingDays: {
        type: Sequelize.INTEGER
      },
      paidDays: {
        type: Sequelize.INTEGER
      },
      lopDays: {
        type: Sequelize.INTEGER
      },
      leavesTaken: {
        type: Sequelize.INTEGER
      },
      basicSalary: {
        type: Sequelize.FLOAT
      },
      hra: {
        type: Sequelize.FLOAT
      },
      conveyanceAllowances: {
        type: Sequelize.FLOAT
      },
      medicalAllowances: {
        type: Sequelize.FLOAT
      },
      otherAllowances: {
        type: Sequelize.FLOAT
      },
      totalEarnings: {
        type: Sequelize.FLOAT
      },
      epf: {
        type: Sequelize.FLOAT
      },
      esiHealthInsurance: {
        type: Sequelize.FLOAT
      },
      tds: {
        type: Sequelize.FLOAT
      },
      loanRecovery: {
        type: Sequelize.FLOAT
      },
      totalDeductions: {
        type: Sequelize.FLOAT
      },
      netSalary: {
        type: Sequelize.FLOAT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Payrolls');
  }
};