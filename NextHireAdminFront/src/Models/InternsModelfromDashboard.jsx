import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { IoIosShareAlt } from "react-icons/io";

const JobsModalFromDashboard = ({ isOpen, setIsOpen, data }) => {
  const navigate = useNavigate();

  const handleJobClick = (jobId) => {
    // navigate(`/job/${jobId}`); // assuming you have a job details page
    // setIsOpen(false);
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
            className="fixed top-[70px] left-[290px] h-[80vh] overflow-auto w-[90vw] max-w-5xl p-6 bg-white rounded-xl shadow-xl -translate-x-1/2 -translate-y-1/2 z-[1000]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Job Postings
              </h3>
              <button
                className="text-gray-500 hover:text-gray-800 text-xl"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            {data.length === 0 ? (
              <p className="text-gray-500 text-sm">No job postings found.</p>
            ) : (
              <div className="overflow-auto">
                <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                  <thead className="bg-[#f9fafb] text-gray-700 uppercase text-xs tracking-wider">
                    <tr>
                      <th className="px-4 py-3 border-b">Job Title</th>
                      <th className="px-4 py-3 border-b">Company</th>
                      <th className="px-4 py-3 border-b">Location</th>
                      <th className="px-4 py-3 border-b">Pay Rate</th>
                      <th className="px-4 py-3 border-b">Work Mode</th>
                      <th className="px-4 py-3 border-b">Skills Needed</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {data.map((job) => (
                      <tr
                        key={job.id}
                        className="hover:bg-gray-50 transition duration-150 "
                        onClick={() => handleJobClick(job.JobId)}
                      >
                        <td className="px-4 py-2 font-medium text-gray-700 flex items-center gap-1">
                          {job.JobTitle || (
                            <span className="italic text-gray-400">N/A</span>
                          )}
                          {/* <IoIosShareAlt className="text-gray-500 text-base" /> */}
                        </td>
                        <td className="px-4 py-2 text-gray-600">
                          {job.CompanyName}
                        </td>
                        <td className="px-4 py-2 text-gray-600">
                          {job.JobLocation}
                        </td>
                        <td className="px-4 py-2 text-gray-600">
                          {job.PayRate}
                        </td>
                        <td className="px-4 py-2 text-gray-600">
                          {job.WorkMode}
                        </td>
                        <td className="px-2 py-2 text-gray-600 flex flex-wrap gap-1">
                          {job.SkillSetNeeded ? (
                            job.SkillSetNeeded.split(",").map(
                              (skill, index) => (
                                <span
                                  key={index}
                                  className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full"
                                >
                                  {skill.trim()}
                                </span>
                              )
                            )
                          ) : (
                            <span className="italic text-gray-400">N/A</span>
                          )}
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

export default JobsModalFromDashboard;
