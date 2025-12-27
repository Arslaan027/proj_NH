import React from "react";
import { DatePicker } from "@heroui/react";

const LeaveApplication = ({
  handleSubmit,
  formData,
  handleChange,
  loading,
}) => {
  return (
    <div className="w-full max-w-3xl  bg-white p-4 rounded-xl shadow-md mt-5">
      <h2 className="text-xl font-semibold text-[#11254A] mb-6 text-center">
        📝 Leave Application
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        {/* First Row: 3 Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-medium text-gray-600 mb-1">
              Employee ID
            </label>
            <input
              type="text"
              name="empId"
              value={formData.empId}
              disabled
              className="w-full px-3 py-1.5 border border-gray-300 rounded-md bg-gray-100 text-gray-600 text-sm cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-600 mb-1">
              Leave Type
            </label>
            <select
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
              className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#11254A] focus:outline-none"
              required
            >
              <option value="">Select type</option>
              <option value="sick">Sick Leave</option>
              <option value="casual">Casual Leave</option>
              <option value="unpaid">Unpaid Leave</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-gray-600 mb-1">
              Days Count
            </label>
            <input
              type="number"
              name="daysCount"
              value={formData.daysCount}
              disabled
              className="w-full px-3 py-1.5 border border-gray-200 rounded-md bg-gray-100 text-gray-600 text-sm cursor-not-allowed"
            />
          </div>
        </div>

        {/* Second Row: 2 Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-gray-600 mb-1">
              Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#11254A] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-medium text-gray-600 mb-1">
              End Date
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#11254A] focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Reason */}
        <div>
          <label className="block font-medium text-gray-600 mb-1">Reason</label>
          <textarea
            name="reason"
            rows={3}
            value={formData.reason}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#11254A] focus:outline-none"
            placeholder="Brief reason for leave"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 rounded-md bg-[#11254A] text-white font-medium hover:bg-[#0e1e3d] transition"
          disabled={loading}
        >
          {loading ? "Applying..." : "Apply for Leave"}
        </button>
      </form>
    </div>
  );
};

export default LeaveApplication;
