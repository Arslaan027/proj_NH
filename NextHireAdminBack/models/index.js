const { Sequelize, DataTypes } = require("sequelize");

// Initialize Sequelize instance
const sequelize = new Sequelize("esscontroller", "root", "", {
  host: "localhost",
  logging: false,
  dialect: "mysql",
});

// Test database connection
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
})();

// Initialize database object
const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

// Import models
db.employee = require("./employee")(sequelize, DataTypes);
db.payroll = require("./payroll")(sequelize, DataTypes);
db.taskassignment = require("./taskassignment")(sequelize, DataTypes);
db.leave = require("./leave")(sequelize, DataTypes);
db.ticketraise = require("./ticketRaise")(sequelize, DataTypes);
db.notification = require("./notification")(sequelize, DataTypes);

// Define associations
db.employee.hasMany(db.taskassignment, {
  as: "tasks",
  foreignKey: "empId",
  sourceKey: "empId",
});

db.employee.hasMany(db.leave, {
  as: "leaves",
  foreignKey: "empId",
  sourceKey: "empId",
});

db.employee.hasMany(db.ticketraise, {
  as: "raisedByEmployee",
  foreignKey: "raisedBy",
  sourceKey: "empId",
});

db.taskassignment.belongsTo(db.employee, {
  as: "employee",
  foreignKey: "empId",
  targetKey: "empId",
});

db.leave.belongsTo(db.employee, {
  as: "employee",
  foreignKey: "empId",
  targetKey: "empId",
});

db.ticketraise.belongsTo(db.employee, {
  as: "raisedByEmployee",
  foreignKey: "raisedBy",
  targetKey: "empId",
});

db.employee.hasMany(db.payroll, {
  as: "payrolls",
  foreignKey: "empId",
  sourceKey: "empId",
});

db.payroll.belongsTo(db.employee, {
  as: "employee",
  foreignKey: "empId",
  targetKey: "empId",
});

// Sync models
sequelize.sync({ force: false });

module.exports = db;
