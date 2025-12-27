"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Leaves", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      empId: {
        type: Sequelize.STRING(10),
        allowNull: false,
        references: {
          model: "Employees", // Name of the table
          key: "empId", // Primary key in the Employees table
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      leaveType: {
        type: Sequelize.ENUM(
          "sick",
          "casual",
          "vacation",
          "unpaid",
          "maternity",
          "paternity"
        ),
        allowNull: false,
      },
      startDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      endDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM("pending", "approved", "rejected", "cancelled"),
        defaultValue: "pending",
        allowNull: false,
      },
      requestedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
        allowNull: false,
      },
      approvedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      rejectedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      approverId: {
        type: Sequelize.STRING(10),
        allowNull: true,
        references: {
          model: "Employees",
          key: "empId",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      reason: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      approverComments: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      daysCount: {
        type: Sequelize.INTEGER,
        allowNull: false,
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
    await queryInterface.dropTable("Leaves");
  },
};
