const db = require("../models");
const Payroll = db.payroll;
const Employee = db.employee;
const Leave = db.leave;
const { StatusCodes } = require("http-status-codes");
const { Op, fn, col, literal } = require("sequelize");
const moment = require("moment");

const getAllEmployeePayroll = async (req, res) => {
  try {
    const payroll = await Payroll.findAll({
      order: [["createdAt", "DESC"]],
      include: {
        model: Employee,
        as: "employee",
        attributes: ["firstName", "lastName", "email"],
      },
    });

    res
      .status(StatusCodes.OK)
      .json({ msg: "Success", error: "False", data: payroll });
  } catch (error) {
    console.error("Error fetching payroll:", error);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Error fetching payroll" });
  }
};

const addSalary = async (req, res) => {
  try {
    const {
      empId,
      uan,
      pfNo,
      esiNo,
      bankName,
      bankAccountNo,
      grossWage,
      totalWorkingDays,
      lopDays,
      epf,
      esiHealthInsurance,
      tds,
      loanRecovery,
      payrollMonth,
    } = req.body;

    if (!empId || !grossWage || !lopDays) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "empId, lopDays and grossWage  are required fields.",
      });
    }

    const employee = await Employee.findOne({ where: { empId } });
    console.log(employee.leaveCount);
    if (!employee) {
      return res.status(StatusCodes.NOT_FOUND).json({
        error: `Employee with empId ${empId} not found.`,
      });
    }

    const leavesCount = await Leave.count({
      where: {
        empId,
        status: "approved",
        [Op.and]: [
          literal(`YEAR(createdAt) = YEAR('${payrollMonth}')`),
          literal(`MONTH(createdAt) = MONTH('${payrollMonth}')`),
        ],
      },
    });

    const existingSalary = await Payroll.findOne({
      where: {
        empId,
        [Op.and]: [
          literal(`YEAR(payrollMonth) = YEAR('${payrollMonth}')`),
          literal(`MONTH(payrollMonth) = MONTH('${payrollMonth}')`),
        ],
      },
    });

    if (existingSalary) {
      return res.status(StatusCodes.CONFLICT).json({
        error: `Salary record for empId ${empId} already exists for the month ${payrollMonth}.`,
      });
    }
    const salaryOfDaysCount = totalWorkingDays - lopDays;
    const dailyWage = (grossWage / 30).toFixed(2); //==> Round daily wage to 2 decimal places
    const basicSalary = (dailyWage * salaryOfDaysCount * 0.5).toFixed(2);
    const hra = (dailyWage * salaryOfDaysCount * 0.2).toFixed(2);
    const conveyanceAllowances = (dailyWage * salaryOfDaysCount * 0.16).toFixed(
      2
    );
    const medicalAllowances = (dailyWage * salaryOfDaysCount * 0.02).toFixed(2);
    const otherAllowances = (dailyWage * salaryOfDaysCount * 0.12).toFixed(2);

    //==> Convert them back to numbers for further calculations
    const dailyWageNumber = parseFloat(dailyWage);
    const basicSalaryNumber = parseFloat(basicSalary);
    const hraNumber = parseFloat(hra);
    const conveyanceAllowancesNumber = parseFloat(conveyanceAllowances);
    const medicalAllowancesNumber = parseFloat(medicalAllowances);
    const otherAllowancesNumber = parseFloat(otherAllowances);

    //==> Total earnings calculation
    const totalEarnings = (
      basicSalaryNumber +
      hraNumber +
      conveyanceAllowancesNumber +
      medicalAllowancesNumber +
      otherAllowancesNumber
    ).toFixed(2); //==> Round to 2 decimal places

    //==> For deductions and net salary calculations
    const totalDeductions = (
      epf +
      esiHealthInsurance +
      tds +
      loanRecovery
    ).toFixed(2);

    const duductableLeave =
      leavesCount > employee.leaveCount
        ? leavesCount - employee.leaveCount
        : employee.leaveCount - leavesCount;

    /* -------------------------------------------------------------------------- */
    /*              Debugger Console.log from Dudutable Leave Count               */
    /* -------------------------------------------------------------------------- */

    // console.log("Approved leaves count:", leavesCount);
    // console.log("Leave Balance", employee.leaveCount);
    // console.log("kitne din ki salary milegi: ", salaryOfDaysCount);
    // console.log(
    //   "Deductable Salary: ",
    //   leavesCount > employee.leaveCount
    //     ? leavesCount - employee.leaveCount
    //     : employee.leaveCount - leavesCount
    // );
    // console.log("totalEarnings: ", totalEarnings);
    // console.log("totalDeductions: ", totalDeductions);
    // console.log("Gross: ", grossNet);

    /* -------------------------------------------------------------------------- */
    /*                                     end                                    */
    /* -------------------------------------------------------------------------- */

    const grossNet = parseFloat(totalEarnings) - parseFloat(totalDeductions);
    const netSalary = grossNet.toFixed(2);
    const formattedPayrollMonth = new Date(payrollMonth);

    //==> You can now use the rounded values when creating the payroll record
    const payroll = await Payroll.create({
      empId,
      uan,
      pfNo,
      esiNo,
      bankName,
      bankAccountNo,
      grossWage,
      totalWorkingDays,
      paidDays: salaryOfDaysCount,
      lopDays,
      leavesTaken: duductableLeave,
      basicSalary: basicSalaryNumber,
      hra: hraNumber,
      conveyanceAllowances: conveyanceAllowancesNumber,
      medicalAllowances: medicalAllowancesNumber,
      otherAllowances: otherAllowancesNumber,
      totalEarnings: totalEarnings,
      epf,
      esiHealthInsurance,
      tds,
      loanRecovery,
      totalDeductions,
      netSalary: netSalary,
      payrollMonth: formattedPayrollMonth,
    });

    return res.status(StatusCodes.CREATED).json({
      message: "Salary record added successfully.",
      payroll,
    });
  } catch (error) {
    console.error("Error adding salary:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to add salary record.",
      message: error.message,
    });
  }
};

const getIndividualEmployeeSalaries = async (req, res) => {
  try {
    const { empId } = req.params;

    if (!empId) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "Employee ID is required.",
      });
    }

    const salaries = await Payroll.findAll({ where: { empId } });

    if (!salaries || salaries.length === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({
        error: `No salary records found for empId ${empId}.`,
      });
    }

    return res.status(StatusCodes.OK).json({
      empId,
      salaries,
    });
  } catch (error) {
    console.error("Error fetching salaries:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to retrieve salary records.",
      message: error.message,
    });
  }
};

const updateSalary = async (req, res) => {
  try {
    const { empId } = req.params;
    const {
      payrollMonth,
      uan,
      pfNo,
      esiNo,
      bankName,
      bankAccountNo,
      grossWage,
      totalWorkingDays = 30,
      paidDays,
      lopDays,
      leavesTaken,
      epf = 0,
      esiHealthInsurance = 0,
      tds = 0,
      loanRecovery = 0,
    } = req.body;

    if (!empId || !payrollMonth) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "Both empId and payrollMonth are required.",
      });
    }

    if (!grossWage || !paidDays) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "grossWage and paidDays are required for salary update.",
      });
    }

    const payroll = await Payroll.findOne({
      where: {
        empId,
        payrollMonth,
      },
    });

    if (!payroll) {
      return res.status(StatusCodes.NOT_FOUND).json({
        error: `No payroll record found for empId ${empId} and payrollMonth ${payrollMonth}.`,
      });
    }

    const dailyWage = grossWage / 30;
    const basicSalary = dailyWage * paidDays * 0.5;
    const hra = dailyWage * paidDays * 0.2;
    const conveyanceAllowances = dailyWage * paidDays * 0.16;
    const medicalAllowances = dailyWage * paidDays * 0.02;
    const otherAllowances = dailyWage * paidDays * 0.12;

    const totalEarnings =
      basicSalary +
      hra +
      conveyanceAllowances +
      medicalAllowances +
      otherAllowances;

    const totalDeductions = epf + esiHealthInsurance + tds + loanRecovery;
    const netSalary = totalEarnings - totalDeductions;

    await payroll.update({
      uan,
      pfNo,
      esiNo,
      bankName,
      bankAccountNo,
      grossWage,
      totalWorkingDays,
      paidDays,
      lopDays,
      leavesTaken,
      basicSalary,
      hra,
      conveyanceAllowances,
      medicalAllowances,
      otherAllowances,
      totalEarnings,
      epf,
      esiHealthInsurance,
      tds,
      loanRecovery,
      totalDeductions,
      netSalary,
    });

    return res.status(StatusCodes.OK).json({
      message: "Salary record updated successfully.",
      payroll,
    });
  } catch (error) {
    console.error("Error updating salary:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to update salary record.",
      message: error.message,
    });
  }
};

//==> http://localhost:3001/ESSController/payrollMonthly/EES001?month=08
//==> params = EES001, Query = ?month=0822 => 08/2022 (for which employe and which monthand Year)
const getEmployeeSalaryByMonth = async (req, res) => {
  try {
    const { empId } = req.params;
    const { month } = req.query;

    if (!empId || !month || month.length !== 4) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error:
          "Both empId and a valid month-year (e.g., '0825' for August 2025) are required.",
      });
    }

    //==> Extract year and month from the month string (e.g., '0825' -> year: '2025', month: '08')
    const year = `20${month.slice(2)}`; //==> Extract the last two digits and add '20' for the year
    const monthNumber = month.slice(0, 2); //==> Get the first two digits for the month

    //==> Check if it's a valid month and year
    if (parseInt(monthNumber) < 1 || parseInt(monthNumber) > 12) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error:
          "Invalid month format. Please use 'MMYY' (e.g., '0825' for August 2025).",
      });
    }

    //==> Modify the query to match both year and month
    const salaries = await Payroll.findAll({
      where: {
        empId,
        [Op.and]: [
          literal(`YEAR(payrollMonth) = ${year}`), //==> Match the year part of payrollMonth
          literal(`MONTH(payrollMonth) = ${monthNumber}`), //==> Match the month part of payrollMonth
        ],
      },
      // include: {
      //   model: Employee,
      //   as: "employee",
      //   attributes: ["firstName", "lastName", "email"],
      // },
    });

    if (!salaries || salaries.length === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({
        error: `No salary records found for empId ${empId} in month ${monthNumber} of year ${year}.`,
      });
    }
    const employee = await Employee.findOne({ where: { empId } });
    return res.status(StatusCodes.OK).json({
      empId,
      month: monthNumber,
      year,
      leaveBalance: employee.leaveCount,
      salaries,
    });
  } catch (error) {
    console.error("Error fetching salary:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Failed to retrieve salary records.",
      message: error.message,
    });
  }
};

module.exports = {
  getAllEmployeePayroll,
  addSalary,
  getIndividualEmployeeSalaries,
  updateSalary,
  getEmployeeSalaryByMonth,
};
