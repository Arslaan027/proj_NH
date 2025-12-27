"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("TaskAssignments", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      empId: {
        type: Sequelize.STRING(10),
        allowNull: false,
        references: {
          model: "Employees",
          key: "empId",
        },
        onDelete: "CASCADE",
      },
      assignedBy: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      priority: {
        type: Sequelize.ENUM("low", "medium", "high", "urgent"),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM("pending", "in progress", "completed", "overdue"),
        allowNull: false,
        defaultValue: "pending",
      },
      startDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      dueDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      completionDate: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      progress: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      comments: {
        type: Sequelize.TEXT,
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
      deletedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });

    await queryInterface.addConstraint("TaskAssignments", {
      fields: ["empId"],
      type: "foreign key",
      name: "taskassignments_empId_fk",
      references: {
        table: "Employees",
        field: "empId",
      },
      onDelete: "CASCADE",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("TaskAssignments");
  },
};
