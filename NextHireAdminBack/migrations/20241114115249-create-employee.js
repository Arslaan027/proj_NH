"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Employees", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      firstName: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      lastName: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      passwordHash: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      accessRole: {
        type: Sequelize.ENUM(
          "employee",
          "manager",
          "hr",
          "admin",
          "superadmin"
        ),
        allowNull: false,
      },
      department: {
        type: Sequelize.STRING(50),
      },
      designation: {
        type: Sequelize.STRING(50),
      },
      dateOfJoining: {
        type: Sequelize.DATE,
      },
      status: {
        type: Sequelize.ENUM("active", "inactive", "terminated"),
        defaultValue: "active",
      },
      contactNumber: {
        type: Sequelize.STRING(15),
      },
      reportingManager: {
        type: Sequelize.STRING(15),
      },
      address: {
        type: Sequelize.TEXT,
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      deletedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Employees");
  },
};
