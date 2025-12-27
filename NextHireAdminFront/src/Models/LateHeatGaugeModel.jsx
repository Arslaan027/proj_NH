import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IoIosShareAlt } from "react-icons/io";
import { useNavigate } from "react-router-dom";

// Utility function to calculate minutes late
const getLateMinutes = (inTimeStr) => {
  const [inHours, inMinutes] = inTimeStr.split(":").map(Number);
  const scheduledHour = 9;
  const scheduledMinute = 45;

  const lateInMinutes =
    inHours * 60 + inMinutes - (scheduledHour * 60 + scheduledMinute);
  return lateInMinutes > 0 ? `${lateInMinutes} min` : "-";
};

const LateHeatGaugeModel = ({ isOpen, setIsOpen, lateEmployees }) => {
  const navigate = useNavigate();

  const handleNameClick = (empId) => {
    navigate(`/emp/${empId}`);
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/10 backdrop-blur-sm z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Box */}
          <motion.div
            className="fixed top-36 left-80 w-[90vw] max-w-4xl p-6 bg-white rounded-xl shadow-xl -translate-x-1/2 -translate-y-1/2 z-[1000]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Today’s Late Record
              </h3>
              <button
                className="text-gray-500 hover:text-gray-800 text-xl"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            {lateEmployees.length === 0 ? (
              <p className="text-gray-500 text-sm">No late employees found.</p>
            ) : (
              <div className="overflow-auto h-96">
                <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                  <thead className="bg-[#f9fafb] text-gray-700 uppercase text-xs tracking-wider">
                    <tr>
                      <th className="px-4 py-3 border-b">Employee Code</th>
                      <th className="px-4 py-3 border-b">Name</th>
                      <th className="px-4 py-3 border-b">IN Time</th>
                      <th className="px-4 py-3 border-b">Late</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {lateEmployees.map((emp, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition duration-150"
                      >
                        <td
                          className="px-4 py-2 font-medium text-gray-700 cursor-pointer flex items-center gap-1"
                          onClick={() => handleNameClick(emp.Empcode)}
                        >
                          {emp.Empcode}
                          <IoIosShareAlt className="text-gray-500 text-base" />
                        </td>
                        <td className="px-4 py-2 text-gray-600 uppercase">
                          {emp.Name || "N/A"}
                        </td>
                        <td className="px-4 py-2 text-gray-600">
                          {emp.INTime}
                        </td>
                        <td className="px-4 py-2 text-red-600/70">
                          {getLateMinutes(emp.INTime)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LateHeatGaugeModel;
