import React, { useState } from "react";

import LeaveRecordDetailsModel from "../Models/LeaveRecordDetailsModel";

const LeaveRecord = ({ leaves }) => {
  const [selectedLeave, setSelectedLeave] = useState(null); // State for selected leave
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility

  const handleRowClick = (leave) => {
    setSelectedLeave(leave); // Set selected leave details
    setIsModalOpen(true); // Open the modal
  };

  const closeModal = () => {
    setIsModalOpen(false); // Close the modal
    setSelectedLeave(null); // Clear the selected leave details
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md overflow-y-auto">
      <h2 className="text-2xl font-semibold mb-4 text-[#11254A]">
        Applied Leaves
      </h2>
      {leaves.length === 0 ? (
        <p className="text-gray-500 text-sm text-center">
          No leaves applied yet.
        </p>
      ) : (
        <table className="w-full table-auto text-sm">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-left">
              <th className="p-2 border-b">Type</th>
              <th className="p-2 border-b">Start</th>
              <th className="p-2 border-b">End</th>
              <th className="p-2 border-b">Applied On</th>
              <th className="p-2 border-b">Days</th>
              <th className="p-2 border-b">Reason</th>
              <th className="p-2 border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 transition border-b cursor-pointer"
                onClick={() => handleRowClick(leave)} // On row click, open the modal
              >
                <td className="p-2">{leave.leaveType}</td>
                <td className="p-2">
                  {new Date(leave.startDate).toLocaleDateString("en-GB")}
                </td>
                <td className="p-2">
                  {new Date(leave.endDate).toLocaleDateString("en-GB")}
                </td>
                <td className="p-2">
                  {new Date(leave.createdAt).toLocaleDateString("en-GB")}
                </td>
                <td className="p-2">{leave.daysCount}</td>
                <td className="p-2">{leave.reason}</td>
                <td className="p-2">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      leave.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : leave.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {leave.status.charAt(0).toUpperCase() +
                      leave.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal for displaying leave details with AnimatePresence for smooth animation */}
      <LeaveRecordDetailsModel
        isModalOpen={isModalOpen}
        selectedLeave={selectedLeave}
        closeModal={closeModal}
      />
    </div>
  );
};

export default LeaveRecord;
