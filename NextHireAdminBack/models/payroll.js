// models/payroll.js

const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Payroll extends Model {
    static associate(models) {
      // A Payroll belongs to one Employee
      Payroll.belongsTo(models.Employee, {
        foreignKey: "empId",
        as: "employee",
      });
    }
  }

  Payroll.init(
    {
      empId: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      uan: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      pfNo: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      esiNo: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      bankName: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      bankAccountNo: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      grossWage: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      totalWorkingDays: {
        type: DataTypes.INTEGER,
        defaultValue: 30,
      },
      paidDays: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      lopDays: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      leavesTaken: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      basicSalary: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      hra: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      conveyanceAllowances: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      medicalAllowances: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      otherAllowances: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      totalEarnings: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      epf: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      esiHealthInsurance: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      tds: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      loanRecovery: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      totalDeductions: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      netSalary: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      payrollMonth: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Payroll",
      tableName: "Payrolls",
    }
  );

  return Payroll;
};
