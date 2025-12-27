import React, { useMemo } from "react";
import { AgCharts } from "ag-charts-react";

const MonthlyJobPosting = ({ monthlyJobFrequency }) => {
  console.log({ monthlyJobFrequency });

  // ✅ Convert "YYYY-MM" → "Mon YYYY" (e.g., "Oct 2025")
  const transformedData = useMemo(() => {
    return (
      monthlyJobFrequency?.map((item) => {
        let formattedMonth = "Unknown";
        if (item.month) {
          const date = new Date(item.month + "-01"); // safely make valid date
          formattedMonth = date.toLocaleString("default", {
            month: "short",
            // year: "numeric",
          });
        }

        return {
          month: formattedMonth,
          hires: item.jobCount,
        };
      }) || []
    );
  }, [monthlyJobFrequency]);

  const options = {
    data: transformedData,
    series: [
      {
        type: "line",
        xKey: "month",
        xName: "Month",
        yKey: "hires",
        yName: "Jobs",
        interpolation: { type: "smooth" },
        marker: { enabled: true, fill: "#c60001", stroke: "#c60001" },
        stroke: "#c60001",
      },
    ],
    axes: [
      {
        type: "category",
        position: "bottom",
      },
      {
        type: "number",
        position: "left",
        nice: true,
        min: 0,
        tick: {
          count: 6,
          interval: 1,
        },
        label: {
          formatter: (params) =>
            Number.isInteger(params.value) ? params.value : "",
        },
      },
    ],
  };

  return (
    <div className="rounded-2xl overflow-hidden w-full mt-10">
      <AgCharts options={options} style={{ height: "180px", width: "100%" }} />
    </div>
  );
};

export default MonthlyJobPosting;
