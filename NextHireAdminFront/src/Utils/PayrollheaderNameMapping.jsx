export const headerNameMapping = {
  bankName: "Bank Name",
  bankAccountNo: "Bank Account No",
  leavesTaken: "Leaves Taken",
  basicSalary: "Basic Salary",
  hra: "HRA",
  conveyanceAllowances: "Conveyance Allowances",
  medicalAllowances: "Medical Allowances",
  otherAllowances: "Other Allowances",
  totalEarnings: "Total Earnings",
  esiHealthInsurance: "ESI Health Insurance",
  tds: "TDS",
  loanRecovery: "Loan Recovery",
  totalDeductions: "Total Deductions",
  netSalary: "Net Salary",
  empId: "Employee ID",
  uan: "Universal Account Number",
  pfNo: "Provident Fund Number",
  esiNo: "Employee State Insurance Number",
  totalWorkingDays: "Total Working Days",
  paidDays: "Paid Days",
  lopDays: "Loss of Pay Days",
  epf: "Employee's PF",
};

//==> Fields you want to exclude from the detail view
export const excludedKeys = [
  "id",
  "empId",
  "createdAt",
  "updatedAt",
  "uan",
  "pfNo",
  "esiNo",
  "payrollMonth",
  "epf",
  "lopDays",
  "grossWage",
  "totalWorkingDays",
  "paidDays",
  "lopDays",
];

// export default headerNameMapping;
