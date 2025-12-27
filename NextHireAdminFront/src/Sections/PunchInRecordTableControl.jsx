import React, { useEffect, useState } from "react";
import { useAuth } from "../Utils/AuthContext";
import { PiExportLight } from "react-icons/pi";
import { TiArrowBack } from "react-icons/ti";
import { VscRepoFetch } from "react-icons/vsc";
import { Button } from "@heroui/react"; // 👈 Import Button from HeroUI

const LOCAL_STORAGE_KEY = "previousPayrollSearches";

const PayrollTableControl = ({
  exportToCSV,
  Download,
  empCode,
  fromDate,
  handleBack,
  toDate,
  fetchPunchData,
  loading,
  setEmpCode,
  setFromDate,
  setToDate,
  navigatedEmpId = {},
}) => {
  const { user } = useAuth();
  const [searchHistory, setSearchHistory] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];
    setSearchHistory(saved);
  }, []);

  const saveSearch = (code) => {
    if (!code || code.trim() === "") return;
    setSearchHistory((prev) => {
      const updated = [code, ...prev.filter((id) => id !== code)].slice(0, 5);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleFetch = () => {
    const searchCode =
      user.role === "manager" ? navigatedEmpId.empId : empCode.trim();
    saveSearch(searchCode);
    fetchPunchData(searchCode);
    setShowSuggestions(false);
  };

  const employeeId = user.role === "manager" ? navigatedEmpId.empId : empCode;

  return (
    <div className="flex flex-col gap-4 mb-4 p-3 bg-white rounded-lg shadow-sm border border-gray-200 relative lg:flex-row lg:items-end lg:justify-between">
      {/* Employee ID Field */}
      <div className="flex flex-col text-sm w-full lg:w-1/4 relative">
        <label className="text-gray-700/60 font-medium mb-0.5">
          Employee ID
        </label>
        <input
          type="text"
          placeholder="ALL / EES123"
          value={employeeId || ""}
          onChange={(e) => {
            if (user.role !== "manager") {
              setEmpCode(e.target.value);
              setShowSuggestions(true);
            }
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          className="border border-gray-300 px-3 py-1.5 rounded-md text-sm shadow-sm focus:ring-1 focus:ring-primary focus:outline-none transition-all"
          disabled={user.role === "manager"}
        />
        {showSuggestions &&
          searchHistory.length > 0 &&
          user.role !== "manager" && (
            <ul className="absolute top-full mt-1 left-0 w-full bg-white border border-gray-200 rounded-md shadow max-h-40 overflow-auto z-[1000]">
              {searchHistory.map((id) => (
                <li
                  key={id}
                  onClick={() => {
                    setEmpCode(id);
                    setShowSuggestions(false);
                  }}
                  className="px-3 py-1.5 hover:bg-gray-100 cursor-pointer text-sm"
                >
                  {id}
                </li>
              ))}
            </ul>
          )}
      </div>

      {/* Date Pickers and Actions */}
      <div className="flex flex-col gap-3 w-full lg:w-3/4 text-sm lg:flex-row lg:items-end lg:justify-end">
        <div className="flex flex-col w-full lg:w-auto">
          <label className="text-gray-700/60 font-medium mb-0.5">From</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border border-gray-300 px-3 py-1.5 rounded-md shadow-sm focus:ring-1 focus:ring-primary focus:outline-none transition-all"
          />
        </div>

        <div className="flex flex-col w-full lg:w-auto">
          <label className="text-gray-700/60 font-medium mb-0.5">To</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border border-gray-300 px-3 py-1.5 rounded-md shadow-sm focus:ring-1 focus:ring-primary focus:outline-none transition-all"
          />
        </div>

        <div className="flex items-stretch sm:items-end gap-2 w-full lg:w-auto">
          <Button
            onPress={handleFetch}
            isLoading={loading}
            color="primary"
            className="flex items-center justify-center gap-2 text-white px-4 py-[6px] rounded-lg text-sm shadow-sm transition-all w-full sm:w-auto"
          >
            {!loading && (
              <>
                <VscRepoFetch />
                Fetch
              </>
            )}
          </Button>

          <div className="relative group w-full sm:w-auto">
            <Button
              onPress={exportToCSV}
              variant="outline"
              className="flex items-center justify-center gap-2 bg-[rgba(198,0,1,0.1)] text-gray-800 px-4 py-[6px] rounded-lg text-sm shadow-sm hover:bg-[#c60001] hover:text-white transition-all w-full sm:w-auto"
            >
              <PiExportLight
                size={18}
                className="group-hover:scale-110 transition-transform duration-150"
              />
              <span className="md:hidden">Export</span>
            </Button>
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-2 py-1 rounded-md pointer-events-none whitespace-nowrap">
              Export CSV
            </div>
          </div>

          {user.role === "manager" && (
            <div className="relative group w-full sm:w-auto">
              <Button
                onPress={handleBack}
                variant="outline"
                className="flex items-center justify-center gap-2 bg-[rgba(198,0,1,0.1)] text-gray-800 px-4 py-[6px] rounded-lg text-sm shadow-sm hover:bg-[#c60001] hover:text-white transition-all w-full sm:w-auto"
              >
                <TiArrowBack size={20} />
              </Button>
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-2 py-1 rounded-md pointer-events-none">
                Back
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PayrollTableControl;
