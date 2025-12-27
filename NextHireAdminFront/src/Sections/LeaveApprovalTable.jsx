import React, { useState } from "react";
import { BadgeCheck, XCircle, RotateCcw } from "lucide-react";
import LeaveStatusReupdateModel from "../Models/LeaveStatusReupdateModel";

const LeaveApprovalTable = ({ userData, handleActionClick }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);

  const openModal = (leave) => {
    setSelectedLeave(leave);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedLeave(null);
    setModalOpen(false);
  };

  const sortedLeaves = [...userData.leaves].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );

  return (
    <>
      {/* Table for Desktop */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-[#11254A] text-white">
            <tr>
              <th className="px-4 py-3">Employee</th>
              <th className="px-4 py-3">From</th>
              <th className="px-4 py-3">To</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Response</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedLeaves.map((leave) => (
              <tr
                key={leave.id}
                className="border-t border-gray-200 hover:bg-gray-50 transition-all"
              >
                <td className="px-4 py-3 font-medium text-[#11254A]">
                  {userData.fullName}
                </td>
                <td className="px-4 py-3">{leave.startDate?.split("T")[0]}</td>
                <td className="px-4 py-3">{leave.endDate?.split("T")[0]}</td>
                <td className="px-4 py-3 capitalize">{leave.leaveType}</td>
                <td className="px-4 py-3">{leave.reason}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      leave.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : leave.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {leave.status}
                  </span>
                </td>
                <td className="px-4 py-3">{leave.approverComments}</td>
                <td className="px-4 py-3 text-center">
                  {leave.status === "pending" ? (
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-3 py-1 rounded-lg text-xs font-medium shadow-sm transition-all duration-200 ease-in-out hover:shadow-md"
                        onClick={() => handleActionClick(leave, "approved")}
                      >
                        <BadgeCheck size={14} />
                        Approve
                      </button>
                      <button
                        className="flex items-center gap-1 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-3 py-1 rounded-lg text-xs font-medium shadow-sm transition-all duration-200 ease-in-out hover:shadow-md"
                        onClick={() => handleActionClick(leave, "rejected")}
                      >
                        <XCircle size={14} />
                        Reject
                      </button>
                    </div>
                  ) : (
                    <button
                      className="flex items-center justify-center gap-1 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white px-3 py-1 rounded-lg text-xs font-medium shadow-sm transition-all duration-200 ease-in-out hover:shadow-md mx-auto"
                      onClick={() => openModal(leave)}
                    >
                      <RotateCcw size={14} className="animate-spin-slow" />
                      Update Status
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile view: Card layout */}
      <div className="sm:hidden space-y-4">
        {sortedLeaves.map((leave) => (
          <div
            key={leave.id}
            className="border rounded-lg p-4 shadow-sm bg-white space-y-2"
          >
            <div>
              <strong className="text-[#11254A]">{userData.fullName}</strong>
            </div>
            <div>
              <span className="font-semibold">From:</span>{" "}
              {leave.startDate?.split("T")[0]}
            </div>
            <div>
              <span className="font-semibold">To:</span>{" "}
              {leave.endDate?.split("T")[0]}
            </div>
            <div>
              <span className="font-semibold">Type:</span>{" "}
              {leave.leaveType?.toUpperCase()}
            </div>
            <div>
              <span className="font-semibold">Reason:</span> {leave.reason}
            </div>
            <div>
              <span className="font-semibold">Status:</span>{" "}
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                  leave.status === "pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : leave.status === "approved"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {leave.status}
              </span>
            </div>
            <div>
              <span className="font-semibold">Response:</span>{" "}
              {leave.approverComments || "—"}
            </div>

            <div className="pt-2">
              {leave.status === "pending" ? (
                <div className="flex gap-2">
                  <button
                    className="flex-1 flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-xs font-medium"
                    onClick={() => handleActionClick(leave, "approved")}
                  >
                    <BadgeCheck size={14} />
                    Approve
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-medium"
                    onClick={() => handleActionClick(leave, "rejected")}
                  >
                    <XCircle size={14} />
                    Reject
                  </button>
                </div>
              ) : (
                <button
                  className="w-full flex items-center justify-center gap-1 bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-medium"
                  onClick={() => openModal(leave)}
                >
                  <RotateCcw size={14} className="animate-spin-slow" />
                  Update Status
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Status Update Modal */}
      {modalOpen && selectedLeave && (
        <LeaveStatusReupdateModel
          leave={selectedLeave}
          onClose={closeModal}
          onUpdateStatus={handleActionClick}
        />
      )}
    </>
  );
};

export default LeaveApprovalTable;
