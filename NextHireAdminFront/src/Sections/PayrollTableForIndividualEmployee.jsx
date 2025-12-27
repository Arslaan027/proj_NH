import React, { useState } from "react";
import { BlobProvider } from "@react-pdf/renderer";
import generatePDF from "../Utils/PayrollPDFGeneration";
import {
  headerNameMapping,
  excludedKeys,
} from "../Utils/PayrollheaderNameMapping";
import { FileDown, User, Calendar } from "lucide-react";

const PayrollTableForIndividualEmployee = ({
  selectedMonth,
  selectedEmpId,
  payrollData,
}) => {
  if (!payrollData || payrollData.length === 0) return null;

  //==> Get the filtered keys by excluding unwanted ones
  const filteredKeys = Object.keys(payrollData[0]).filter(
    (key) => !excludedKeys.includes(key)
  );
  console.log(filteredKeys);

  //==> Track the state of PDF generation
  const [downloadUrl, setDownloadUrl] = useState(null);
  const formattedDate = `${selectedMonth.slice(0, 2)}/20${selectedMonth.slice(
    2
  )}`;

  return (
    <div className="overflow-x-auto mt-6 rounded-lg">
      {/* Title Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        {/* Title Section */}
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-700">
            <User className="w-5 h-5 text-[#11254A]" />
            {selectedEmpId
              ? `Employee ID: ${selectedEmpId}`
              : "Select an Employee"}
          </h3>
          <p className="flex items-center gap-2 text-sm ml-0.5 text-gray-500">
            <Calendar className="w-4 h-4 text-gray-400" />
            {formattedDate ? `Month: ${formattedDate}` : "Select a Month"}
          </p>
        </div>

        {/* Download Button */}
        <div className="mt-4 md:mt-0">
          <BlobProvider
            document={generatePDF({
              payrollData,
              filteredKeys,
              headerNameMapping,
              selectedEmpId,
              selectedMonth,
            })}
          >
            {({ url, loading }) =>
              loading ? (
                <span className="text-gray-500 text-sm">Generating PDF...</span>
              ) : (
                <a
                  href={url}
                  download={`Salary-Slip_${selectedEmpId}_${selectedMonth}.pdf`}
                  className="flex items-center justify-center gap-2 bg-[#c60001] text-white px-4 py-1.5 rounded-lg text-sm shadow-sm hover:bg-[#a80000] hover:text-white disabled:opacity-50 transition-all w-full sm:w-auto whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4" />
                  Download PDF
                </a>
              )
            }
          </BlobProvider>
        </div>
      </div>

      {/* Payroll Data Section */}
      <div className="grid gap-6 mt-6">
        {payrollData.map((row, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
          >
            <h4 className="text-md text-[#11254A] mb-4">Payroll Record</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {[
                ...filteredKeys.filter((key) => key !== "netSalary"),
                "netSalary",
              ].map((key) => (
                <div
                  key={key}
                  className={`flex flex-col ${
                    key === "netSalary"
                      ? "bg-gray-100 p-3 rounded-md shadow-sm text-right"
                      : ""
                  }`}
                >
                  <span className="text-sm text-gray-500">
                    {headerNameMapping[key] || key}
                  </span>
                  <span
                    className={`text-base font-medium ${
                      key === "totalEarnings"
                        ? "text-green-700 font-semibold text-lg"
                        : key === "totalDeductions"
                        ? "text-red-600 font-semibold text-lg"
                        : key === "netSalary"
                        ? "text-[#11254A] font-bold text-xl"
                        : "text-gray-800"
                    }`}
                  >
                    {(() => {
                      const value = row[key];
                      const keysWithRs = [
                        "basicSalary",
                        "hra",
                        "conveyanceAllowances",
                        "medicalAllowances",
                        "otherAllowances",
                        "totalEarnings",
                        "esiHealthInsurance",
                        "tds",
                        "loanRecovery",
                        "epf",
                        "totalDeductions",
                        "netSalary",
                      ];

                      const keysWithDays = [
                        "leavesTaken",
                        "lopDays",
                        "paidDays",
                        "totalWorkingDays",
                      ];

                      if (keysWithRs.includes(key)) {
                        return `Rs. ${value}`;
                      }

                      if (keysWithDays.includes(key)) {
                        return `${value} days`;
                      }

                      return value;
                    })()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PayrollTableForIndividualEmployee;
