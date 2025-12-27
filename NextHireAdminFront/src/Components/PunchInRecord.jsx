import React, { useState } from "react";
import { Download } from "lucide-react";
import PayrollTableControl from "../Sections/PunchInRecordTableControl";
import PayrollTableStats from "../Sections/PunchInRecordTableStats";
import PunchInRecordTable from "../Sections/PunchInRecordTable";
import PunchInPagination from "../Sections/PunchInPagination";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Utils/AuthContext";
import nodata from "../Media/nodata.svg";

const PunchInRecord = () => {
  //==> State to manage employee code, date range, and punch data
  const [empCode, setEmpCode] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [punchData, setPunchData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [counters, setCounters] = useState({
    present: 0,
    absent: 0,
    halfLeave: 0,
    lateDays: 0,
    onTimeDays: 0,
    totalDays: 0,
  });
  const navigate = useNavigate();
  const { user } = useAuth();
  const handleBack = () => {
    navigate(-1);
  };
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const location = useLocation();
  const { employee } = location.state || {};
  const navigatedEmpId = employee;
  //==> Function to format the date to dd/mm/yyyy for API compatibility
  const formatDate = (date) => {
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
  };

  //==> Function to fetch punch data from the API
  const fetchPunchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const username = "enggenv:HR Dept:hr@enggenv1:true";
      const encodedAuth = btoa(username);

      //==> API call to fetch the punch data based on employee code and date range
      const response = await fetch(
        `https://api.etimeoffice.com/api/DownloadInOutPunchData?Empcode=${empCode}&FromDate=${formatDate(
          fromDate
        )}&ToDate=${formatDate(toDate)}`,
        {
          headers: { Authorization: `Basic ${encodedAuth}` },
        }
      );

      const data = await response.json();
      if (!data.Error) {
        //==> Custom Leave and Sundays
        const holidayStrings = [
          "26/01/2025",
          "14/03/2025",
          "15/03/2025",
          "28/03/2025",
          "31/03/2025",
          "07/06/2025",
          "08/06/2025",
          "27/06/2025",
          "15/08/2025",
          "16/08/2025",
          "05/09/2025",
          "02/10/2025",
          "18/10/2025",
          "19/10/2025",
          "27/11/2025",
          "25/12/2025",
          "28/04/2025",
        ];

        const isHoliday = (dateString) => holidayStrings.includes(dateString);

        const filteredData = data.InOutPunchData.filter((record) => {
          const [dd, mm, yyyy] = record.DateString.split("/");
          const date = new Date(`${yyyy}-${mm}-${dd}`);
          return date.getDay() !== 0 && !isHoliday(record.DateString);
        });
        //==> Sorting data by date
        const sortedData = filteredData.sort((a, b) => {
          const dateA = new Date(a.DateString.split("-").reverse().join("-"));
          const dateB = new Date(b.DateString.split("-").reverse().join("-"));
          return dateA - dateB;
        });

        setPunchData(sortedData);

        //==> Calculate different counters like present, absent, half leave, late days, on time days, etc.
        let present = 0,
          absent = 0,
          halfLeave = 0,
          lateDays = 0,
          onTimeDays = 0;
        let totalDaysSet = new Set();
        let totalDays = 0;

        sortedData.forEach((record) => {
          const date = record.DateString.split("-").reverse().join("-");
          totalDaysSet.add(date);

          if (record.Status === "P") present++;
          if (record.Status === "A") absent++;
          if (record.Status === "HL") halfLeave++;

          //==> Check INTime to calculate late and on-time days
          if (record.INTime && record.INTime !== "--:--") {
            const [hour, minute] = record.INTime.split(":").map(Number);
            const totalMinutes = hour * 60 + minute;
            if (totalMinutes <= 585) onTimeDays++;
            else lateDays++;
          }
        });

        totalDays = totalDaysSet.size;

        setCounters({
          present,
          absent,
          halfLeave,
          lateDays,
          onTimeDays,
          totalDays,
        });
      } else {
        setError(data.Msg || "Error fetching punch data"); //==> Handle API error
      }
    } catch {
      setError("Network error"); //==> Handle network error
    } finally {
      setLoading(false); //==> End loading state
    }
  };
  // console.log({ empCode });
  //==> Function to determine if the employee was on time or late based on INTime
  const getPunchBadge = (inTime) => {
    try {
      if (!inTime || inTime === "--:--") return null; //==> Skip empty or invalid times
      const [hour, minute] = inTime.split(":").map(Number);
      const totalMinutes = hour * 60 + minute;
      return totalMinutes <= 585 ? (
        <span className="text-green-600 font-bold">On Time</span>
      ) : (
        <span className="text-red-500 font-bold">Late</span>
      );
    } catch {
      return null; //==> Return null in case of any error
    }
  };

  //==> Function to export punch data to a CSV file
  const exportToCSV = () => {
    if (punchData.length === 0) return; //==> Exit if no data to export

    const header = Object.keys(punchData[0]).join(","); //==> Create header from object keys
    const rows = punchData.map((row) =>
      Object.values(row)
        .map((val) => `"${val}"`) //==> Enclose values in quotes
        .join(",")
    );
    const csvContent = [header, ...rows].join("\n"); //==> Join header and rows
    const blob = new Blob([csvContent], { type: "text/csv" }); //==> Create blob for CSV file
    const url = URL.createObjectURL(blob); //==> Create URL for the file

    const a = document.createElement("a"); //==> Create a temporary link to download the file
    a.href = url;
    a.download = `PunchData_${fromDate}_to_${toDate}.csv`; //==> Filename with date range
    a.click(); //==> Trigger the download
  };

  return (
    <div className="p-0 bg-white max-w-full overflow-x-auto mt-5">
      {/*==> Component to control employee code and date input */}
      <PayrollTableControl
        exportToCSV={exportToCSV}
        empCode={empCode}
        fromDate={fromDate}
        toDate={toDate}
        fetchPunchData={fetchPunchData}
        loading={loading}
        setLoading={setLoading}
        setEmpCode={setEmpCode}
        setFromDate={setFromDate}
        setToDate={setToDate}
        navigatedEmpId={navigatedEmpId}
        Download={Download}
        handleBack={handleBack}
      />

      {/*==> Display counters if employee code is provided and data is available */}
      {empCode && empCode !== "ALL" && punchData.length > 0 && (
        <PayrollTableStats counters={counters} />
      )}

      {/*==> Display error message if any */}
      {error && <p className="text-red-600 font-medium mb-4">{error}</p>}

      {/*==> Show message if no data is found */}
      {punchData.length === 0 && !loading ? (
        <div className="flex flex-col items-center justify-center h-full text-gray-600 font-medium py-16">
          <img src={nodata} alt="No data" className="h-64 opacity-30" />
          <p className="md:text-5xl text-3xl font-roboto text-gray-800/20 -mt-2 select-none">
            Fill Employee Details.
          </p>
        </div>
      ) : (
        //==> Display punch data in a table with pagination
        <PunchInRecordTable
          punchData={
            empCode === "ALL"
              ? punchData
              : punchData.slice(
                  (currentPage - 1) * rowsPerPage,
                  currentPage * rowsPerPage
                )
          }
          getPunchBadge={getPunchBadge}
        />
      )}

      {/*==> Pagination control if there are more records than the rows per page */}
      {empCode !== "ALL" && punchData.length > rowsPerPage && (
        <PunchInPagination
          currentPage={currentPage}
          punchData={punchData}
          rowsPerPage={rowsPerPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
};

export default PunchInRecord;
