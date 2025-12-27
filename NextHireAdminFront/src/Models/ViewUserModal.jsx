import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input } from "@heroui/react";
import { updateUserInfo } from "../Utils/APIServices";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
};

const ViewUserModal = ({ isOpen, onClose, user }) => {
  if (!user) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const [editData, setEditData] = useState({
    Name: user.Name || "",
    Email: user.Email || "",
    PhoneNumber: user.PhoneNumber || "",
    Location: user.Location || "",
    JobProfile: user.JobProfile || "",
    yearOfExp: user.yearOfExp || "",
  });

  const handleChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdate = async () => {
    setIsUpdating(true);
    const response = await updateUserInfo(user.UserId, editData);
    setIsUpdating(false);

    if (response.success === true || response.Status === "Success" || response.message?.toLowerCase().includes("success")
    ) {
    setIsEditing(false);
    window.location.reload()
    onClose();
    } else {
    alert("❌ Failed to update user.");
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
                {user.Name}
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
              // 🔹 View Mode (read-only)
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span className="font-medium">Email:</span>
                  <span>{user.Email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Phone:</span>
                  <span>{user.PhoneNumber || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Location:</span>
                  <span>{user.Location || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Job Profile:</span>
                  <span>{user.JobProfile || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Experience:</span>
                  <span>
                    {user.yearOfExp ? `${user.yearOfExp} yrs` : "N/A"}
                  </span>
                </div>
              </div>
            ) : (
              // 🔹 Edit Mode (input fields)
              <div className="space-y-3 text-gray-700">
                <Input
                  label="Name"
                  value={editData.Name}
                  onValueChange={(val) => handleChange("Name", val)}
                />
                <Input
                  label="Email"
                  value={editData.Email}
                  onValueChange={(val) => handleChange("Email", val)}
                />
                <Input
                  label="Phone Number"
                  value={editData.PhoneNumber}
                  onValueChange={(val) => handleChange("PhoneNumber", val)}
                />
                <Input
                  label="Location"
                  value={editData.Location}
                  onValueChange={(val) => handleChange("Location", val)}
                />
                <Input
                  label="Job Profile"
                  value={editData.JobProfile}
                  onValueChange={(val) => handleChange("JobProfile", val)}
                />
                <Input
                  label="Experience (yrs)"
                  type="number"
                  value={editData.yearOfExp}
                  onValueChange={(val) => handleChange("yearOfExp", val)}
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

export default ViewUserModal;
