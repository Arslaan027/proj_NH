const db = require("../models");
const cron = require("node-cron");
const Employee = db.employee;

// ➤ Runs at 00:00 on the 1st of every month
cron.schedule("0 0 1 * *", async () => {
  try {
    console.log("Running monthly leave addition...");

    const allEmployees = await Employee.findAll({
      where: { deletedAt: null },
    });

    for (const employee of allEmployees) {
      // Add 1.5 monthly leaves
      employee.leaveCount = (employee.leaveCount || 0) + 1.5;

      await employee.save();
    }

    console.log("1.5 leaves added to all active employees.");
  } catch (error) {
    console.error("Error updating leave counts:", error);
  }
});

// ➤ Optional: Run immediately when the file is executed (for testing)
// (async () => {
//   try {
//     console.log("Running immediate leave addition for testing...");

//     const allEmployees = await Employee.findAll({
//       where: { deletedAt: null },
//     });

//     for (const employee of allEmployees) {
//       employee.leaveCount = (employee.leaveCount || 0) + 1.5;
//       await employee.save();
//     }

//     console.log("Immediate run: 1.5 leaves added.");
//   } catch (error) {
//     console.error("Immediate run failed:", error);
//   }
// })();
