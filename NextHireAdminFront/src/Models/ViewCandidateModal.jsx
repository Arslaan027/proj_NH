// Models/ViewCandidateModal.jsx
import React, { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { updateCandidate } from "../Utils/APIServices";

const ViewCandidateModal = ({ isOpen, onClose, candidate, onUpdateSuccess }) => {
  const [editable, setEditable] = useState(false);
  const [formData, setFormData] = useState({});
  const [updating, setUpdating] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "", type: "" });

  useEffect(() => {
    if (candidate) {
      setFormData(candidate);
      setEditable(false); // reset editable when modal opens
    }
  }, [candidate]);

  const formatBool = (value) => (value ? "Yes" : "No");

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpdateClick = () => setEditable(true);

  const handleSave = async () => {
    setUpdating(true);
    try {
      const response = await updateCandidate(candidate.id, formData);
      if (response.success) {
        setToast({ visible: true, message: "Candidate updated successfully!", type: "success" });
        setEditable(false);
        if (onUpdateSuccess) onUpdateSuccess();

        // Auto-hide toast after 2 seconds
        setTimeout(() => {
          setToast({ visible: false, message: "", type: "" });
          onClose(); // close modal automatically
          window.location.reload()
        }, 2000);
      } else {
        setToast({ visible: true, message: "Failed to update candidate.", type: "error" });
        setTimeout(() => setToast({ visible: false, message: "", type: "" }), 3000);
      }
    } catch (error) {
      console.error("Error updating candidate:", error);
      setToast({ visible: true, message: "An error occurred while updating candidate.", type: "error" });
      setTimeout(() => setToast({ visible: false, message: "", type: "" }), 3000);
    } finally {
      setUpdating(false);
    }
  };

  if (!candidate) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <Dialog open={isOpen} onClose={onClose} className="relative z-50">
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/30"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal Panel */}
            <div className="fixed inset-0 flex items-center justify-center p-2">
              <Dialog.Panel
                as={motion.div}
                className="mx-auto w-full max-w-3xl bg-white rounded-xl shadow-xl overflow-hidden max-h-[80vh] flex flex-col"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                {/* Header */}
                <div className="flex justify-between items-center border-b px-5 py-2 bg-gray-50">
                  <Dialog.Title className="text-lg font-semibold text-gray-900">
                    Candidate Details
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 text-sm overflow-y-auto flex-1 space-y-4">
                  {/* Basic Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {[
                      { label: "First Name", key: "first_name" },
                      { label: "Last Name", key: "last_name" },
                      { label: "Email", key: "email" },
                      { label: "Phone", key: "phone" },
                      { label: "Location", key: "location" },
                      { label: "Current Role", key: "current_role" },
                      { label: "Experience", key: "experience" },
                      { label: "Desired Role", key: "desired_role" },
                      { label: "Desired Salary", key: "desired_salary" },
                      { label: "Availability", key: "availability" },
                      { label: "Agree to Terms", key: "agree_to_terms", type: "boolean" },
                      { label: "Agree to Contact", key: "agree_to_contact", type: "boolean" },
                    ].map((item, idx) => (
                      <div key={idx} className="bg-gray-50 p-2 rounded-md">
                        <p className="font-medium text-gray-700">{item.label}</p>
                        {editable ? (
                          item.type === "boolean" ? (
                            <select
                              value={formData[item.key] ? "Yes" : "No"}
                              onChange={(e) =>
                                handleChange(item.key, e.target.value === "Yes")
                              }
                              className="border rounded px-2 py-1 w-full text-sm"
                            >
                              <option>Yes</option>
                              <option>No</option>
                            </select>
                          ) : (
                            <input
                              type="text"
                              value={formData[item.key] || ""}
                              onChange={(e) => handleChange(item.key, e.target.value)}
                              className="border rounded px-2 py-1 w-full text-sm"
                            />
                          )
                        ) : (
                          <p className="text-gray-900">{item.type === "boolean" ? (formData[item.key] ? "Yes" : "No") : formData[item.key] || "N/A"}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Cover Letter */}
                  <div className="bg-gray-50 p-2 rounded-md">
                    <p className="font-medium text-gray-700">Cover Letter</p>
                    {editable ? (
                      <textarea
                        value={formData.cover_letter || ""}
                        onChange={(e) => handleChange("cover_letter", e.target.value)}
                        className="border rounded p-2 w-full text-sm"
                        rows={4}
                      />
                    ) : (
                      <p className="text-gray-900 whitespace-pre-line">{formData.cover_letter || "N/A"}</p>
                    )}
                  </div>

                  {/* Links */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {[
                      { label: "LinkedIn", key: "linkedin_url" },
                      { label: "Portfolio", key: "portfolio_url" },
                      { label: "Resume", key: "resume_url" },
                    ].map((link, idx) => (
                      <div key={idx} className="bg-gray-50 p-2 rounded-md">
                        <p className="font-medium text-gray-700">{link.label}</p>
                        {editable ? (
                          <input
                            type="text"
                            value={formData[link.key] || ""}
                            onChange={(e) => handleChange(link.key, e.target.value)}
                            className="border rounded px-2 py-1 w-full text-sm"
                          />
                        ) : formData[link.key] ? (
                          <a
                            href={formData[link.key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-600 hover:underline flex items-center gap-1 text-sm"
                          >
                            View <ExternalLink className="h-4 w-4" />
                          </a>
                        ) : (
                          <p className="text-gray-500 text-sm">N/A</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end border-t p-2 bg-gray-50 gap-2">
                  {editable ? (
                    <button
                      onClick={handleSave}
                      disabled={updating}
                      className={`px-4 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm transition ${
                        updating ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      {updating ? "Saving..." : "Save"}
                    </button>
                  ) : (
                    <button
                      onClick={handleUpdateClick}
                      className="px-4 py-1.5 
                      bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm transition"
                    >
                      Update
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="px-4 py-1.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm transition"
                  >
                    Close
                  </button>
                </div>
              </Dialog.Panel>
            </div>
          </Dialog>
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
                : toast.type === "error"
                ? "bg-red-600"
                : "bg-yellow-500"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ViewCandidateModal;
