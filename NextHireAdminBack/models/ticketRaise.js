// models/ticketRaise.js
module.exports = (sequelize, DataTypes) => {
  const TicketRaise = sequelize.define(
    "TicketRaise",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      raisedBy: {
        type: DataTypes.STRING(10),
        allowNull: false,
        references: {
          model: "Employees",
          key: "empId",
        },
      },
      priority: {
        type: DataTypes.ENUM("low", "medium", "high", "urgent"),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM(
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
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        allowNull: false,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        allowNull: false,
      },
      resolvedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      comments: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      timestamps: false,
      tableName: "ticketRaises",
    }
  );

  // Define associations
  TicketRaise.associate = (models) => {
    TicketRaise.belongsTo(models.Employee, {
      foreignKey: "raisedBy",
      as: "raisedByEmployee",
    });
  };

  return TicketRaise;
};
