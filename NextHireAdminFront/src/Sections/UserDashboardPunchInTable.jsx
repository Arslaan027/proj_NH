import React, { useState, useEffect } from "react";
import PunchInPagination from "./PunchInPagination"; // Adjust path if needed

const UserDashboardPunchInTable = ({ empId, fromDate, toDate }) => {
  if (!empId) return null;

  const [punchData, setPunchData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 7; // You can adjust this

  // Format date to dd/mm/yyyy for API
  const formatDate = (date) => {
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
  };

  // Fetch data (same as before)
  const fetchPunchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const username = "enggenv:HR Dept:hr@enggenv1:true";
      const encodedAuth = btoa(username);

      const response = await fetch(
        `https://api.etimeoffice.com/api/DownloadInOutPunchData?Empcode=${empId}&FromDate=${formatDate(
          fromDate
        )}&ToDate=${formatDate(toDate)}`,
        {
          headers: { Authorization: `Basic ${encodedAuth}` },
        }
      );

      const data = await response.json();
      if (!data.Error) {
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

        filteredData.sort((a, b) => {
          const [ddA, mmA, yyyyA] = a.DateString.split("/");
          const [ddB, mmB, yyyyB] = b.DateString.split("/");
          return (
            new Date(`${yyyyB}-${mmB}-${ddB}`) -
            new Date(`${yyyyA}-${mmA}-${ddA}`)
          );
        });

        setPunchData(filteredData);
        setCurrentPage(1);
      } else {
        setError(data.Msg || "Error fetching punch data");
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (empId && fromDate && toDate) {
      fetchPunchData();
    }
  }, [empId, fromDate, toDate]);

  // Calculate sliced data for current page
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentPunchData = punchData.slice(indexOfFirst, indexOfLast);

  return (
    <div className="border p-6 rounded-2xl ">
      <h3 className="text-xl font-semibold mb-4 text-[#11254A]">
        Punch-in Records
      </h3>

      {loading && <p>Loading data...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && punchData.length === 0 && (
        <p>No punch-in records found for the selected period.</p>
      )}

      {!loading && !error && punchData.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border rounded-md overflow-hidden">
              <thead className="text-gray-600 uppercase bg-gray-100">
                <tr>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">IN Time</th>
                  <th className="px-4 py-2">OUT Time</th>
                  <th className="px-4 py-2">Work Hours</th>
                  <th className="px-4 py-2">Overtime</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {currentPunchData.map((record, index) => {
                  const [dd, mm, yyyy] = record.DateString.split("/");
                  const dateObj = new Date(`${yyyy}-${mm}-${dd}`);
                  const formattedDate = dateObj.toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  });

                  const formatTime = (time) => {
                    if (!time || time === "--:--") return "--";
                    let [hour, minute] = time.split(":").map(Number);
                    const ampm = hour >= 12 ? "PM" : "AM";
                    hour = hour % 12 || 12;
                    return `${hour}:${minute
                      .toString()
                      .padStart(2, "0")} ${ampm}`;
                  };

                  return (
                    <tr
                      key={index}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-2">{formattedDate}</td>
                      <td className="px-4 py-2">{formatTime(record.INTime)}</td>
                      <td className="px-4 py-2">
                        {formatTime(record.OUTTime)}
                      </td>
                      <td className="px-4 py-2">{record.WorkTime || "--"}</td>
                      <td className="px-4 py-2">{record.OverTime || "--"}</td>
                      <td className="px-4 py-2">
                        {record.Status === "P" && (
                          <span className="text-green-600 font-semibold">
                            Present
                          </span>
                        )}
                        {record.Status === "A" && (
                          <span className="text-red-600 font-semibold">
                            Absent
                          </span>
                        )}
                        {record.Status === "HL" && (
                          <span className="text-yellow-600 font-semibold">
                            Half Leave
                          </span>
                        )}
                        {record.Status === "L" && (
                          <span className="text-yellow-600 font-semibold">
                            Late
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <PunchInPagination
            currentPage={currentPage}
            punchData={punchData}
            rowsPerPage={rowsPerPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default UserDashboardPunchInTable;
