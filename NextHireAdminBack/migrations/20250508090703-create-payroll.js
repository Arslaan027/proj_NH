// migrations/XXXXXXXXXXXX-create-payroll.js

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Payrolls", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      empId: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      uan: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      pfNo: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      esiNo: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      bankName: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      bankAccountNo: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      grossWage: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      totalWorkingDays: {
        type: Sequelize.INTEGER,
        defaultValue: 30,
      },
      paidDays: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      lopDays: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      leavesTaken: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      basicSalary: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      hra: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      conveyanceAllowances: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      medicalAllowances: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      otherAllowances: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      totalEarnings: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      epf: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      esiHealthInsurance: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      tds: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      loanRecovery: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      totalDeductions: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      netSalary: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Payrolls");
  },
};
