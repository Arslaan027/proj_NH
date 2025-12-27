import React from "react";

const PunchInRecordTable = ({ punchData, getPunchBadge }) => {
  console.log({ punchData });
  //==> This Function is turing time from 02:04 (2 hrs 4 mins) -> 2h 2m
  const formatToHrMin = (timeStr) => {
    if (!timeStr || timeStr === "--:--") return "--";
    const [hrs, mins] = timeStr.split(":").map(Number);
    const hrStr = hrs > 0 ? `${hrs}h` : "";
    const minStr = mins > 0 ? `${mins}m` : "";
    return `${hrStr} ${minStr}`.trim() || "0m";
  };

  return (
    <div className="overflow-auto border rounded-lg">
      <table className="min-w-[1000px] text-sm border-collapse w-full">
        <thead className="sticky top-0 bg-gray-100 z-10 text-gray-700 text-left">
          <tr>
            {[
              "Emp Code",
              "Name",
              "Date",
              "Punch In",
              "Punch Out",
              "Working hours",
              "Over Time",
              "Late",
              "Early Out",
              "Status",
              // "Remark",e
              "Badge",
            ].map((head) => (
              <th key={head} className="px-3 py-2 border font-semibold">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {punchData &&
            punchData.map((record, index) => (
              <tr key={index} className="hover:bg-gray-50 text-center">
                <td className="border px-3 py-2">{record.Empcode}</td>
                <td className="border px-3 py-2">{record.Name}</td>
                <td className="border px-3 py-2">{record.DateString}</td>
                <td className="border px-3 py-2">{record.INTime}</td>
                <td className="border px-3 py-2">{record.OUTTime}</td>
                <td className="border px-3 py-2">
                  {formatToHrMin(record.WorkTime)}
                </td>
                <td className="border px-3 py-2 text-blue-600 font-medium">
                  {formatToHrMin(record.OverTime)}
                </td>
                <td className="border px-3 py-2 text-orange-500">
                  {formatToHrMin(record.Late_In)}
                </td>
                <td className="border px-3 py-2 text-purple-600">
                  {formatToHrMin(record.Erl_Out)}
                </td>
                <td
                  className={`border px-3 py-2 font-medium ${
                    record.Status === "P"
                      ? "text-green-600"
                      : record.Status === "A"
                      ? "text-red-600"
                      : "text-gray-700"
                  }`}
                >
                  {record.Status}
                </td>
                {/* <td className="border px-3 py-2">{record.Remark}</td> */}
                <td className="border px-3 py-2">
                  {getPunchBadge(record.INTime)}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default PunchInRecordTable;
