import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Clock, PoundSterling } from "lucide-react";
import { maskText } from "../Services/UtilityFunctions";
import { applyJob } from "../Services/apis";

const JobDetailsModal = ({ job, isOpen, onClose }) => {
  const modalRef = useRef();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "", type: "success" });

  // Close when clicking outside the modal
  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Toast helper
  const showToast = (message, type = "success", duration = 3000) => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, duration);
  };

  // Apply for job
  const handleApply = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      showToast("Please login to apply for a job.", "warning");
      return;
    }

    setLoading(true);
    try {
      await applyJob({ JobId: job.jobId, UserId: userId });

      // Save applied jobs in localStorage
      const storedJobs = JSON.parse(localStorage.getItem("appliedJobs") || "[]");

      if (!storedJobs.includes(job.jobId)) {
        storedJobs.push(job.jobId);
        localStorage.setItem("appliedJobs", JSON.stringify(storedJobs));
      }

      showToast("Job applied successfully!", "success");

      // Close modal after a short delay so toast is visible
      setTimeout(() => {
        onClose();
      }, 500);
    } catch (err) {
      console.error("Apply error:", err.message);
      showToast("Failed to apply for job: " + err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && job && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            <div
              ref={modalRef}
              className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 relative overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-center mb-5 space-x-3">
                <div className="w-12 h-12 bg-primary text-white flex items-center justify-center font-bold rounded-full text-lg">
                  {job.company[0]}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">{job.title}</h2>
                  <p className="text-green-700 font-medium">{maskText(job.company)}</p>
                </div>
              </div>

              {/* Job Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-gray-600 text-sm mb-5">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" /> {maskText(job.location)}
                </div>
                <div className="flex items-center">
                  <PoundSterling className="h-4 w-4 mr-1" /> {job.salary}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" /> {job.posted}
                </div>
              </div>

              {/* Job Description */}
              <div className="mb-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Job Description</h3>
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                  {job.description}
                </p>
              </div>

              {/* Skills */}
              {job.skills?.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs bg-gray-100 border rounded-full text-gray-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Buttons */}
              <div className="flex justify-end mt-6">
                <button
                  onClick={onClose}
                  className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100 text-sm"
                >
                  Close
                </button>
                <button
                  onClick={handleApply}
                  disabled={loading}
                  className={`ml-3 px-4 py-2 bg-primary hover:bg-green-700 text-white rounded-lg text-sm ${
                    loading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Applying..." : "Apply Now"}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Toast Notification */}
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
      )}
    </AnimatePresence>
  );
};

export default JobDetailsModal;
