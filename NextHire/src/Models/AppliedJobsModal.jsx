import React, { useState, useEffect } from "react";
import { X, Clock, MapPin, PoundSterling, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AppliedJobsModal = ({ isOpen, onClose }) => {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [toast, setToast] = useState({ message: "", type: "", visible: false });

  // Load applied jobs from localStorage when modal opens
  useEffect(() => {
    if (isOpen) {
      const jobs = JSON.parse(localStorage.getItem("appliedJobs") || "[]");
      setAppliedJobs(jobs);
    }
  }, [isOpen]);

  // Toast helper
  const showToast = (message, type = "success") => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast({ message: "", type: "", visible: false }), 3000);
  };

  // Delete job
  const deleteJob = (jobId) => {
    const updatedJobs = appliedJobs.filter((job) => job.jobId !== jobId);
    setAppliedJobs(updatedJobs);
    localStorage.setItem("appliedJobs", JSON.stringify(updatedJobs));
    showToast("Job removed successfully!", "success");
  };
console.log({appliedJobs});
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />

            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 p-10"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: "spring", stiffness: 120 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full p-6 relative max-h-[85vh] overflow-y-auto">
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>

                <h2 className="text-2xl font-semibold mb-6">Applied Jobs</h2>

                {appliedJobs.length === 0 ? (
                  <p className="text-gray-600">You have not applied to any jobs yet.</p>
                ) : (
                  <div className="space-y-5">
                    {appliedJobs.map((job, idx) => (
                      <div
                        key={job.jobId || idx}
                        className="bg-white rounded-lg border border-gray-200 p-4 flex flex-col lg:flex-row justify-between"
                      >
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                {job.company?.[0] || "C"}
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                  {job.title || "Untitled Job"}
                                </h3>
                                <p className="text-primary font-medium text-sm">
                                  {job.company || "Unknown Company"}
                                </p>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 text-xs bg-gray-100 rounded-full">
                              {job.type || "Full-time"}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 text-gray-600 text-sm">
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" /> {job.location || "Unknown"}
                            </div>
                            <div className="flex items-center">
                              <PoundSterling className="h-4 w-4 mr-1" /> {job.salary || "-"}
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" /> {job.posted || "-"}
                            </div>
                          </div>

                          <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                            {job.description || "No description available."}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {(job.skills || []).map((skill, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 text-xs border rounded-full text-gray-600 bg-gray-50"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Delete Button */}
                        <div className="mt-4 lg:mt-0 lg:ml-6 flex items-start">
                          <button
                            onClick={() => deleteJob(job.jobId)}
                            className="px-3 py-2 border rounded-lg text-red-600 hover:bg-red-50 flex items-center gap-1 text-sm"
                          >
                            <Trash2 className="h-4 w-4" /> Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-5 py-3 rounded-lg text-white text-sm font-medium shadow-md z-50 ${
              toast.type === "success"
                ? "bg-green-600"
                : toast.type === "warning"
                ? "bg-yellow-500"
                : "bg-red-600"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AppliedJobsModal;
