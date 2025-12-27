// Models/ViewApplicantsModal.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@heroui/react";
import { getApplicationsByJob } from "../Utils/APIServices";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
};

const ViewApplicantsModal = ({ isOpen, onClose, jobId }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen || !jobId) return;

    const fetchApplications = async () => {
      setLoading(true);
      const result = await getApplicationsByJob(jobId);
      if (result.success) {
        setApplications(result.data);
      } else {
        setApplications([]);
        console.error(result.message);
      }
      setLoading(false);
    };

    fetchApplications();
  }, [isOpen, jobId]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] px-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={handleBackdropClick}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl relative flex flex-col"
            style={{ maxHeight: "80vh" }}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b px-6 py-3">
              <h2 className="text-2xl font-semibold text-gray-800">
                Job Applicants
              </h2>
              <Button
                size="sm"
                variant="light"
                className="text-gray-500"
                onPress={onClose}
              >
                ✕
              </Button>
            </div>

            {/* Scrollable Content */}
            <div className="px-6 py-4 overflow-y-auto flex-1 space-y-4">
              {loading ? (
                <p className="text-center text-gray-500">Loading applicants...</p>
              ) : applications.length === 0 ? (
                <p className="text-center text-gray-500">No applicants found.</p>
              ) : (
                applications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 border rounded-xl shadow-sm hover:shadow-md transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50"
                  >
                    {/* Applicant Info */}
                    <div className="flex-1 space-y-1 text-gray-700">
                      <p>
                        <strong>Name:</strong> {app.user?.Name || app.UserId}
                      </p>
                      <p>
                        <strong>Email:</strong> {app.user?.Email || "-"}
                      </p>
                      <p>
                        <strong>Phone:</strong> {app.user?.PhoneNumber || "-"}
                      </p>
                      <p>
                        <strong>Job Profile:</strong> {app.user?.JobProfile || "-"}
                      </p>
                      <p>
                        <strong>Experience:</strong> {app.user?.Experience || "-"} years
                      </p>
                      <p>
                        <strong>Applied:</strong> {formatDate(app.user?.Applied)}
                      </p>
                    </div>

                    {/* Actions & Status */}
                    <div className="flex flex-col gap-2 md:items-end">
                      {app.user?.Resume && (
                        <a
                          href={app.user.Resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 bg-green-600/50 text-sm border-green-800 text-white rounded-md text-center hover:bg-green-700 transition"
                        >
                          View Resume
                        </a>
                      )}
                     
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t px-6 py-3">
              <Button size="sm" className="bg-gray-500 text-white" onPress={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ViewApplicantsModal;
