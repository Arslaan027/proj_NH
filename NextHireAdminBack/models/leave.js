const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Leave extends Model {
    static associate(models) {
      // Define associations
      Leave.belongsTo(models.Employee, {
        foreignKey: "empId",
        as: "employee",
      });

      Leave.belongsTo(models.Employee, {
        foreignKey: "approverId",
        as: "approver",
      });
    }
  }

  Leave.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      empId: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      leaveType: {
        type: DataTypes.ENUM(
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
        type: DataTypes.DATE,
        allowNull: false,
      },
      endDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("pending", "approved", "rejected", "cancelled"),
        defaultValue: "pending",
        allowNull: false,
      },
      requestedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        allowNull: false,
      },
      approvedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      rejectedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      approverId: {
        type: DataTypes.STRING(10),
        allowNull: true,
      },
      reason: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      approverComments: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      daysCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "Leave",
      timestamps: true,
    }
  );

  return Leave;
};
