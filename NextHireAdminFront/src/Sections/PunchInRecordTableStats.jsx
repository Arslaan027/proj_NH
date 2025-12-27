import React from "react";

const statConfig = [
  {
    key: "present",
    label: "Present",
    bg: "bg-[#c60001]/50",
  },
  {
    key: "absent",
    label: "Absent",
    bg: "bg-gray-600/60",
  },
  {
    key: "halfLeave",
    label: "Half Leave",
    bg: "bg-yellow-800/50",
  },
  {
    key: "lateDays",
    label: "Late Days",
    bg: "bg-orange-800/50",
  },
  {
    key: "onTimeDays",
    label: "On Time",
    bg: "bg-green-900/50",
  },
  {
    key: "totalDays",
    label: "Total Days",
    bg: "bg-zinc-700/60",
  },
];

const PayrollTableStats = ({ counters }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6 text-xs text-gray-800">
      {statConfig.map(({ key, label, bg }) => (
        <div key={key} className={`${bg} p-3 rounded-xl shadow-lg text-center`}>
          <p className="font-semibold text-2xl text-white text-semibold font-roboto">
            {counters[key]}
          </p>
          <p className="text-gray-300 font-roboto text-sm text-semibold">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default PayrollTableStats;
