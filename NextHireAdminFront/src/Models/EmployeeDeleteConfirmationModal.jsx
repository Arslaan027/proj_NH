import { Button } from "@heroui/button";
import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { deleteJob } from "../Utils/APIServices";

const EmployeeDeleteConfirmationModal = ({ isOpen, onClose, empId }) => {
  console.log({empId});
  if (!isOpen) return null;

  const handleDelete = async () => {
    try {
      // Call the delete API from service
      const result = await deleteJob(empId);

      if (result.success) {
        alert("Employee deleted successfully.");
        onClose();
      } else {
        alert("Failed to delete the employee: " + result.message);
      }
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("An error occurred while deleting the employee.");
    }
  };

  return (
    <div className="z-50 flex justify-center items-center fixed inset-0 bg-black/10 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
        <h2 className="text-xl mb-1">Are you sure you want to delete this employee?</h2>
        <p className="text-xs text-red-500 italic mb-6">
          (Once deleted, It Can Only Be recovered By Developer)
        </p>

        <div className="flex justify-end mt-4 space-x-4">
          <Button size="sm" onPress={onClose}>
            Cancel
          </Button>

          <Button
            className="bg-primary text-background"
            size="sm"
            onPress={handleDelete}
          >
            <RiDeleteBin6Line className="mr-1" /> Confirm Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDeleteConfirmationModal;
