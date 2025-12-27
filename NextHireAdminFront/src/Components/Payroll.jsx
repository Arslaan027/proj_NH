import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../Utils/AuthContext";
import AddPayrollModelForms from "../Models/AddPayrollModelForm";
import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import nodata from "../Media/nodata.svg";
import PayrollTableForIndividualEmployee from "../Sections/PayrollTableForIndividualEmployee";
import { VscRepoFetch } from "react-icons/vsc";

const Payroll = () => {
  const { user } = useAuth();
  // console.log(user);
  const [isOpen, setIsOpen] = useState(false);
  const { empId } = useParams();
  const [payrollData, setPayrollData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedEmpId, setSelectedEmpId] = useState(user.empId);
  // Auto-set empId from URL if user is admin
  useEffect(() => {
    if (user.role === "admin" && empId) {
      setSelectedEmpId(empId);
    }
  }, [user.role, empId]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    const numericFields = [
      "grossWage",
      "totalWorkingDays",
      "paidDays",
      "lopDays",
      "leavesTaken",
      "epf",
      "esiHealthInsurance",
      "tds",
      "loanRecovery",
    ];

    const processedForm = {
      ...data,
      ...Object.fromEntries(
        numericFields.map((key) => [key, parseFloat(data[key] || 0)])
      ),
    };

    try {
      await axios.post(
        "https://api.nexthirerecruitment.co.uk/ESSController/add-salary",
        processedForm
      );
      alert("Payroll created successfully!");
      setIsOpen(false);
    } catch (err) {
      console.error("Error creating payroll", err);
      toast.error("Failed to create Payroll.", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  const handleFetchPayroll = async () => {
    if (!selectedEmpId || !selectedMonth) {
      toast.error("Add Both Employee ID and Month.", {
        position: "bottom-right",
        autoClose: 5000,
      });
      return;
    }

    try {
      const res = await axios.get(
        `https://api.nexthirerecruitment.co.uk/ESSController/payrollMonthly/${selectedEmpId}?month=${selectedMonth}`
      );
      const { salaries } = res.data;
      setPayrollData(salaries);
    } catch (err) {
      toast.error("Payroll not found for the selected employee and month.", {
        position: "bottom-right",
        autoClose: 5000,
      });

      setPayrollData([]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Payroll Fetch UI */}
      <div className="mt-5 rounded-lg space-y-4">
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 p-4 border rounded-xl justify-between items-center">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full">
            {user.role === "admin" && selectedEmpId && (
              <div className="w-full md:w-1/3 hidden">
                <label htmlFor="empId" className="text-gray-700 text-xs block">
                  Employee ID
                </label>
                <input
                  id="empId"
                  value={selectedEmpId}
                  disabled
                  className="border border-[#e5e7eb] px-4 py-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#11254A] transition duration-300"
                />
              </div>
            )}

            <div className="w-full md:w-1/3">
              <label
                htmlFor="month"
                className="text-gray-700/60 font-medium mb-0.5"
              >
                Select Month
              </label>
              <input
                id="month"
                type="month"
                placeholder="Select Month"
                onChange={(e) => {
                  const [year, month] = e.target.value.split("-");
                  setSelectedMonth(`${month}${year.slice(2)}`);
                }}
                className="border border-[#e5e7eb] px-4 py-1 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#11254A] transition duration-300"
              />
            </div>
          </div>

          <div className="w-full flex  gap-3 items-stretch sm:items-end sm:justify-end sm:flex-wrap">
            <button
              onClick={handleFetchPayroll}
              className="flex items-center justify-center gap-2 bg-[#c60001] text-white px-4 py-1.5 rounded-lg text-sm shadow-sm hover:bg-[#a80000] hover:text-white disabled:opacity-50 transition-all w-full sm:w-auto"
            >
              <VscRepoFetch />
              Fetch
            </button>

            {user.role === "admin" && (
              <button
                onClick={() => setIsOpen(true)}
                className="flex items-center justify-center gap-2 bg-[#c60001] text-white px-4 py-1.5 rounded-lg text-sm shadow-sm hover:bg-[#a80000] hover:text-white disabled:opacity-50 transition-all w-full sm:w-auto whitespace-nowrap"
              >
                Create Payroll
              </button>
            )}
          </div>
        </div>

        {/* Render payroll table */}
        {payrollData.length > 0 && (
          <PayrollTableForIndividualEmployee
            selectedEmpId={selectedEmpId}
            selectedMonth={selectedMonth}
            payrollData={payrollData}
          />
        )}
      </div>
      {payrollData.length == 0 && (
        <div className="flex flex-col items-center justify-center h-full text-gray-600 font-medium py-16">
          <img src={nodata} alt="No data" className="h-64 opacity-30" />
          <p className="md:text-5xl text-3xl font-roboto text-gray-800/20 -mt-2 select-none">
            Enter the Month.
          </p>
        </div>
      )}

      {isOpen && (
        <AddPayrollModelForms
          setIsOpen={setIsOpen}
          handleSubmit={handleSubmit}
        />
      )}

      <ToastContainer />
    </div>
  );
};

export default Payroll;
