import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarCheck,
  FaCalendarTimes,
  FaCheckCircle,
  FaRegClock,
  FaTimes,
  FaUserAlt,
} from "react-icons/fa";

const LeaveRecordDetailsModal = ({
  isModalOpen,
  selectedLeave,
  closeModal,
}) => {
  return (
    <AnimatePresence>
      {isModalOpen && selectedLeave && (
        <motion.div
          className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-40 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="bg-white p-8 rounded-lg max-w-lg w-full shadow-xl border border-gray-200"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-semibold text-gray-800">
                Leave Details
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-600 hover:text-gray-800 text-xl transition-all"
              >
                <FaTimes />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {/* Days */}
              <div className="flex items-center text-gray-600">
                <FaRegClock className="text-gray-400 mr-2" />
                <p className="font-medium">
                  <strong>Days:</strong>
                </p>
              </div>
              <div className="flex items-center text-gray-800 justify-end">
                <p>{selectedLeave.daysCount}</p>
              </div>

              {/* Reason */}
              <div className="flex items-center text-gray-600">
                <FaRegClock className="text-gray-400 mr-2" />
                <p className="font-medium">
                  <strong>Reason:</strong>
                </p>
              </div>
              <div className="flex items-center text-gray-800 justify-end">
                <p>{selectedLeave.reason}</p>
              </div>

              {/* Approver's Comment */}
              <div className="flex items-center text-gray-600">
                <FaUserAlt className="text-gray-400 mr-2" />
                <p className="font-medium">
                  <strong>Approver's Comment:</strong>
                </p>
              </div>
              <div className="flex items-center text-gray-800 justify-end">
                <p>{selectedLeave.approverComments || "Wait for Approver"}</p>
              </div>

              {/* Status */}
              <div className="flex items-center text-gray-600">
                <FaCheckCircle
                  className={`mr-2 ${
                    selectedLeave.status === "pending"
                      ? "text-yellow-500"
                      : selectedLeave.status === "approved"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                />
                <p className="font-medium">
                  <strong>Status:</strong>
                </p>
              </div>
              <div className="flex items-center text-gray-800 justify-end">
                <p>
                  {selectedLeave.status.charAt(0).toUpperCase() +
                    selectedLeave.status.slice(1)}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LeaveRecordDetailsModal;
