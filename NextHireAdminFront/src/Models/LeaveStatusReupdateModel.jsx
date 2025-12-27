import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

const LeaveStatusReupdateModel = ({ leave, onClose, onUpdateStatus }) => {
  const [newStatus, setNewStatus] = useState(leave.status);

  const handleSave = () => {
    if (newStatus !== leave.status) {
      onUpdateStatus(leave, newStatus);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm border m-4"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-[#11254A]">
              Update Leave Status
            </h2>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-black"
            >
              <FaTimes />
            </button>
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Select New Status
            </label>
            <select
              className="w-full border rounded px-3 py-2"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-[#11254A] text-white rounded hover:bg-opacity-90 text-sm"
              >
                Save
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LeaveStatusReupdateModel;
