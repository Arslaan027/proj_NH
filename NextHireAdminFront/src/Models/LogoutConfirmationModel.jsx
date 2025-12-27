import React from "react";
import { motion } from "framer-motion";

const LogoutConfirmationModel = ({ onLogout, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div className="bg-white rounded-lg shadow-lg w-64">
        <div className="p-4 text-center">
          <h2 className="font-semibold text-[#11254A]">Confirm Logout</h2>
          <p className="text-sm text-gray-600">
            Are you sure you want to log out?
          </p>
        </div>
        <div className="px-4 pb-4 flex gap-4">
          <button
            onClick={onLogout}
            className="w-full bg-[#c20001] text-white py-2 rounded-md hover:bg-[#9e0000] transition"
          >
            Logout
          </button>
          <button
            onClick={onClose}
            className="w-full bg-gray-300 text-black py-2 rounded-md hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default LogoutConfirmationModel;
