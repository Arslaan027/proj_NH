import React from "react";
import ReactECharts from "echarts-for-react";

const RosePieChart = ({ summary }) => {
  // 🔹 Convert summary object into chart-friendly array
  const chartData = summary
    ? Object.entries(summary).map(([key, value]) => ({
        name: key
          .replace(/([A-Z])/g, " $1") // make "totalJobs" → "Total Jobs"
          .replace(/^./, (str) => str.toUpperCase()), // capitalize first letter
        value,
      }))
    : [];

  const option = {
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c}",
    },
    series: [
      {
        type: "pie",
        roseType: "area",
        radius: [20, 95],
        center: ["50%", "52%"],
        itemStyle: {
          borderRadius: 8,
        },
        label: {
          show: true,
          position: "outside",
          formatter: "{b}",
          fontSize: 12,
          color: "#444",
        },
        labelLine: {
          show: true,
        },
        data: chartData,
      },
    ],
  };

  return (
    <ReactECharts option={option} style={{ height: "80%", width: "100%" }} />
  );
};

export default RosePieChart;
