// migrations/<timestamp>-create-ticketRaise-table.js
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("ticketRaises", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      raisedBy: {
        type: Sequelize.STRING(10),
        allowNull: false,
        references: {
          model: "Employees",
          key: "empId",
        },
      },
      priority: {
        type: Sequelize.ENUM("low", "medium", "high", "urgent"),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM(
          "open",
          "in progress",
          "resolved",
          "closed",
          "reopened"
        ),
        allowNull: false,
        defaultValue: "open",
      },
      raisedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
        allowNull: false,
      },
      resolvedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      comments: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("ticketRaises");
  },
};
