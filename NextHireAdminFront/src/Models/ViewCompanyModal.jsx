import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input } from "@heroui/react";
import { updateCompanyInfo } from "../Utils/APIServices";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
};

const ViewCompanyModal = ({ isOpen, onClose, company }) => {
  if (!company) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const [editData, setEditData] = useState({
    CompanyName: company.CompanyName || "",
    CompanyLocation: company.CompanyLocation || "",
    PostersName: company.PostersName || "",
    PostersContactEmail: company.PostersContactEmail || "",
    PostersContactNumber: company.PostersContactNumber || "",
    IsBlackListed: company.IsBlackListed || false,
  });

  const handleChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdate = async () => {
    setIsUpdating(true);
    const response = await updateCompanyInfo(company.JobId, editData);
    setIsUpdating(false);

    if (
      response.success === true ||
      response.status === true ||
      response.message?.toLowerCase().includes("success")
    ) {
      window.location.reload()
      setIsEditing(false);
      onClose();
    } else {
      alert("❌ Failed to update company info.");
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
            className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-xl relative"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <h2 className="text-2xl font-semibold text-gray-800">
                {company.CompanyName}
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

            {/* Content */}
            {!isEditing ? (
              // 🔹 View Mode
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span className="font-medium">Location:</span>
                  <span>{company.CompanyLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Poster Name:</span>
                  <span>{company.PostersName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Poster Email:</span>
                  <span>{company.PostersContactEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Poster Number:</span>
                  <span>{company.PostersContactNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <span
                    className={
                      company.IsBlackListed ? "text-red-600" : "text-green-600"
                    }
                  >
                    {company.IsBlackListed ? "Blacklisted" : "Active"}
                  </span>
                </div>
              </div>
            ) : (
              // 🔹 Edit Mode
              <div className="space-y-3 text-gray-700">
                <Input
                  label="Company Name"
                  value={editData.CompanyName}
                  onValueChange={(val) => handleChange("CompanyName", val)}
                />
                <Input
                  label="Company Location"
                  value={editData.CompanyLocation}
                  onValueChange={(val) => handleChange("CompanyLocation", val)}
                />
                <Input
                  label="Poster Name"
                  value={editData.PostersName}
                  onValueChange={(val) => handleChange("PostersName", val)}
                />
                <Input
                  label="Poster Email"
                  value={editData.PostersContactEmail}
                  onValueChange={(val) =>
                    handleChange("PostersContactEmail", val)
                  }
                />
                <Input
                  label="Poster Number"
                  value={editData.PostersContactNumber}
                  onValueChange={(val) =>
                    handleChange("PostersContactNumber", val)
                  }
                />


              </div>
            )}

            {/* Footer */}
            <div className="mt-6 flex justify-end gap-3">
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
                  className="bg-blue-600 text-white"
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

export default ViewCompanyModal;
