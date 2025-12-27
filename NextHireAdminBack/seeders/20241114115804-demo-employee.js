"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert(
      "Employees",
      [
        {
          firstName: "Rahil",
          lastName: "Ansari",
          email: "Ansari@example.com",
          passwordHash: "hashedpassword",
          accessRole: "manager",
          department: "Engineering",
          designation: "Software Engineer",
          dateOfJoining: new Date(),
          status: "active",
          contactNumber: "1234567890",
          reportingManager: "Manager Name",
          address: "123 Street, City, Country",
          createdAt: new Date(),
          updatedAt: new Date(),
          empId: "EES001",
        },
        {
          firstName: "Arslaan",
          lastName: "Ahmad",
          email: "Arslaan@example.com",
          passwordHash: "hashedpassword",
          accessRole: "manager",
          department: "HR",
          designation: "HR Manager",
          dateOfJoining: new Date(),
          status: "active",
          contactNumber: "0987654321",
          reportingManager: "CEO Name",
          address: "456 Avenue, City, Country",
          createdAt: new Date(),
          updatedAt: new Date(),
          empId: "EES002",
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Employees", null, {});
  },
};
