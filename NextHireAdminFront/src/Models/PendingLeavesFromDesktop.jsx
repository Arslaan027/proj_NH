import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const PendingLeavesFromDesktop = ({ isOpen, setIsOpen, data }) => {
  const jobList = data?.data || [];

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
            className="fixed top-[100px] left-[310px] w-[90vw] max-w-4xl p-6 bg-white rounded-xl shadow-xl -translate-x-1/2 -translate-y-1/2 z-[1000]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Active Job Listings ({jobList.length})
              </h3>
              <button
                className="text-gray-500 hover:text-gray-800 text-xl"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Table */}
            {jobList.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-4">
                No job listings found.
              </p>
            ) : (
              <div className="overflow-auto max-h-[60vh]">
                <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                  <thead className="bg-[#f9fafb] text-gray-700 uppercase text-xs tracking-wider">
                    <tr>
                      <th className="px-4 py-3 border-b">Job ID</th>
                      <th className="px-4 py-3 border-b">Title</th>
                      <th className="px-4 py-3 border-b">Location</th>
                      <th className="px-4 py-3 border-b">Pay Rate</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {jobList.map((job) => (
                      <tr
                        key={job.id}
                        className="hover:bg-gray-50 transition duration-150"
                      >
                        <td className="px-4 py-2 font-medium text-gray-800/80">
                          {job.JobId}
                        </td>
                        <td className="px-4 py-2 text-gray-800/80">
                          {job.JobTitle}
                        </td>
                        <td className="px-4 py-2 text-gray-800/80">
                          {job.JobLocation}
                        </td>
                        <td className="px-4 py-2 text-gray-800/80">
                          {job.PayRate || "N/A"}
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

export default PendingLeavesFromDesktop;
