const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Employee extends Model {
    static associate(models) {
      Employee.hasMany(models.TaskAssignment, {
        foreignKey: "empId",
        as: "tasks",
      });

      Employee.hasMany(models.TaskAssignment, {
        foreignKey: "assignedBy",
        as: "assignedTasks",
      });

      Employee.hasMany(models.Payroll, {
        foreignKey: "empId",
        as: "payrolls",
      });
    }
  }

  Employee.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      empId: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: true,
      },
      firstName: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },
      passwordHash: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      accessRole: {
        type: DataTypes.ENUM(
          "employee",
          "manager",
          "hr",
          "admin",
          "superadmin",
          "itadmin"
        ),
        allowNull: false,
      },
      department: {
        type: DataTypes.STRING(50),
      },
      designation: {
        type: DataTypes.STRING(50),
      },
      dateOfJoining: {
        type: DataTypes.DATE,
      },
      status: {
        type: DataTypes.ENUM("active", "inactive", "terminated"),
        defaultValue: "active",
      },
      contactNumber: {
        type: DataTypes.STRING(15),
      },
      reportingManager: {
        type: DataTypes.STRING(15),
      },
      address: {
        type: DataTypes.TEXT,
      },
      emergencyContactPerson: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      emergencyContactNumber: {
        type: DataTypes.STRING(15),
        allowNull: true,
      },
      personalEmail: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      dob: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      highestQualification: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      leaveCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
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
      // Define the virtual field directly as a getter
      fullName: {
        type: DataTypes.VIRTUAL,
        get() {
          return `${this.firstName} ${this.lastName}`;
        },
      },
    },
    {
      sequelize,
      modelName: "Employee",
      paranoid: true,
      timestamps: true,
    }
  );

  return Employee;
};
