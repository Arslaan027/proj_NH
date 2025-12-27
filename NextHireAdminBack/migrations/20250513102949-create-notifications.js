"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("notifications", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      userId: {
        type: Sequelize.STRING(255), // VARCHAR for userId
        allowNull: false,
      },
      category: {
        type: Sequelize.STRING(50), // VARCHAR for category
        allowNull: false,
      },
      empId: {
        type: Sequelize.STRING(255), // VARCHAR for empId
        allowNull: false,
      },
      message: {
        type: Sequelize.TEXT, // TEXT for message body
        allowNull: false,
      },
      read: {
        type: Sequelize.BOOLEAN,
        defaultValue: false, // Default to false, meaning unread
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW, // Current timestamp
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW, // Current timestamp
        allowNull: false,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("notifications");
  },
};
