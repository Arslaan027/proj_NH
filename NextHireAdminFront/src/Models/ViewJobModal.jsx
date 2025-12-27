// Models/ViewJobModal.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input } from "@heroui/react";
import { updateJobInfo } from "../Utils/APIServices";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
};

const ViewJobModal = ({ isOpen, onClose, job }) => {
  if (!job) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const [editData, setEditData] = useState({
    title: job.title || "",
    location: job.location || "",
    companyName: job.companyName || "",
    payRate: job.payRate || "",
    jobType: job.jobType || "",
    workMode: job.workMode || "",
    posterName: job.posterName || "",
    posterContactEmail: job.posterContactEmail || "",
    posterContactNumber: job.posterContactNumber || "",
    isActive: job.isActive || false,
  });

  const handleChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

const handleUpdate = async () => {
  setIsUpdating(true);

  const payload = {
    JobTitle: editData.title,
    JobLocation: editData.location,
    CompanyName: editData.companyName,
    PayRate: editData.payRate,
    JobType: editData.jobType,
    WorkMode: editData.workMode,
    PostersName: editData.posterName,
    PostersContactEmail: editData.posterContactEmail,
    PostersContactNumber: editData.posterContactNumber,
  };

  const response = await updateJobInfo(job.jobId, payload);
  setIsUpdating(false);

  if (
    response.success === true ||
    response.status === true ||
    response.message?.toLowerCase().includes("success")
  ) {
    window.location.reload();
    setIsEditing(false);
    onClose();
  } else {
    alert("❌ Failed to update job info.");
  }
};


  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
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
            className="bg-white rounded-2xl shadow-2xl w-full max-w-xl relative flex flex-col"
            style={{ maxHeight: "80vh" }}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b px-6 py-3">
              <h2 className="text-2xl font-semibold text-gray-800">
                {job.title}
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
            <div className="px-6 py-4 overflow-y-auto flex-1">
              {!isEditing ? (
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between">
                    <span className="font-medium">Location:</span>
                    <span>{job.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Company Name:</span>
                    <span>{job.companyName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Pay Rate:</span>
                    <span>{job.payRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Job Type:</span>
                    <span>{job.jobType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Work Mode:</span>
                    <span>{job.workMode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Poster Name:</span>
                    <span>{job.posterName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Poster Email:</span>
                    <span>{job.posterContactEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Poster Number:</span>
                    <span>{job.posterContactNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Status:</span>
                    <span
                      className={job.isActive ? "text-green-600" : "text-red-600"}
                    >
                      {job.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-gray-700">
                  <Input
                    label="Job Title"
                    value={editData.title}
                    onValueChange={(val) => handleChange("title", val)}
                  />
                  <Input
                    label="Location"
                    value={editData.location}
                    onValueChange={(val) => handleChange("location", val)}
                  />
                  <Input
                    label="Company Name"
                    value={editData.companyName}
                    onValueChange={(val) => handleChange("companyName", val)}
                  />
                  <Input
                    label="Pay Rate"
                    value={editData.payRate}
                    onValueChange={(val) => handleChange("payRate", val)}
                  />
                  <Input
                    label="Job Type"
                    value={editData.jobType}
                    onValueChange={(val) => handleChange("jobType", val)}
                  />
                  <Input
                    label="Work Mode"
                    value={editData.workMode}
                    onValueChange={(val) => handleChange("workMode", val)}
                  />
                  <Input
                    label="Poster Name"
                    value={editData.posterName}
                    onValueChange={(val) => handleChange("posterName", val)}
                  />
                  <Input
                    label="Poster Email"
                    value={editData.posterContactEmail}
                    onValueChange={(val) => handleChange("posterContactEmail", val)}
                  />
                  <Input
                    label="Poster Number"
                    value={editData.posterContactNumber}
                    onValueChange={(val) =>
                      handleChange("posterContactNumber", val)
                    }
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t px-6 py-3">
              <Button
                size="sm"
                className="bg-gray-500 text-white"
                onPress={onClose}
              >
                Close
              </Button>

              {!isEditing ? (
                <Button
                  size="sm"
                  className="bg-green-600 text-white"
                  onPress={() => setIsEditing(true)}
                >
                  Edit Info
                </Button>
              ) : (
                <Button
                  size="sm"
                  className="bg-green-600 text-white"
                  onPress={handleUpdate}
                  isLoading={isUpdating}
                >
                  {isUpdating ? "Updating..." : "Save Changes"}
                </Button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ViewJobModal;
