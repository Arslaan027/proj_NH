"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class TaskAssignment extends Model {
    static associate(models) {
      // Association with Employee (for the assigned employee)
      TaskAssignment.belongsTo(models.Employee, {
        foreignKey: "empId",
        as: "employee", // alias for the assigned employee
      });

      // Association with Employee (for the employee who assigns the task)
      TaskAssignment.belongsTo(models.Employee, {
        foreignKey: "assignedBy",
        as: "assigner", // alias for the person who assigned the task
      });
    }
  }

  TaskAssignment.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      empId: {
        type: DataTypes.STRING(10),
        allowNull: false,
        references: {
          model: "Employees", // Employee model
          key: "empId", // foreign key column in Employee
        },
        onDelete: "CASCADE", // Optionally delete related TaskAssignments when the Employee is deleted
      },
      assignedBy: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      priority: {
        type: DataTypes.ENUM("low", "medium", "high", "urgent"),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("pending", "in progress", "completed", "overdue"),
        allowNull: false,
        defaultValue: "pending",
      },
      startDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      dueDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      completionDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      progress: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      comments: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      deletedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "TaskAssignment",
      paranoid: true,
      timestamps: true,
    }
  );

  return TaskAssignment;
};
