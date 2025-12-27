import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Input } from "@heroui/react";
import axios from "axios";
import {
  IoMdCloseCircleOutline,
  IoMdPersonAdd,
  IoMdRemoveCircleOutline,
} from "react-icons/io";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import {
  departments,
  designations,
  emergencyContacts,
} from "../Utils/EmployeeTableUtilities";

const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariant = {
  hidden: { opacity: 0, y: "-10%" },
  visible: { opacity: 1, y: "0%" },
  exit: { opacity: 0, y: "-10%" },
};

export default function EditEmployeeModal({ isOpen, onClose, empId }) {
  const [formData, setFormData] = useState({
    empId: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    contactNumber: "",
    accessRole: "employee",
    department: "",
    designation: "",
    dateOfJoining: "",
    reportingManager: "",
    address: "",
    emergencyContactPerson: "",
    emergencyContactNumber: "",
  });
  useEffect(() => {
    if (empId) {
      const token = sessionStorage.getItem("token");

      axios
        .get(`https://api.nexthirerecruitment.co.uk/ESSController/employees/${empId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          const data = response.data;
          // Format the dateOfJoining here
          data.dateOfJoining = formatDate(data.dateOfJoining);
          setFormData(data);
        })
        .catch((err) => {
          console.error("Error fetching employee data:", err);
        });
    }
  }, [empId]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = sessionStorage.getItem("token");

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (typeof value !== "object") {
          data.append(key, value);
        }
      });

      const response = await axios.put(
        `https://api.nexthirerecruitment.co.uk/ESSController/employees/${empId}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      window.location.reload();
      onClose();
    } catch (err) {
      alert(err?.response?.data?.error || "Something went wrong!");
      console.error(err);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-indexed, so add 1
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}/${month}/${day}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="z-50 flex justify-center items-center fixed inset-0 bg-black/10 backdrop-blur-sm"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl p-6 w-full max-w-5xl shadow-xl"
            variants={modalVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Edit Employee</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <IoMdCloseCircleOutline size={20} />
              </button>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-6">
                  {/* Profile Picture Upload */}
                  <div className="flex flex-col items-center">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Picture
                    </label>
                    <div
                      className="relative w-32 h-32 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden cursor-pointer hover:border-gray-500 transition"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files[0];
                        if (file && file.type.startsWith("image/")) {
                          setFormData((prev) => ({
                            ...prev,
                            profilePicture: file,
                          }));
                        }
                      }}
                    >
                      {formData.profilePicture ? (
                        <img
                          src={URL.createObjectURL(formData.profilePicture)}
                          alt="Preview"
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <span className="text-xs text-gray-400 text-center px-2">
                          Drag & drop or click to upload
                        </span>
                      )}
                      <input
                        type="file"
                        name="profilePicture"
                        accept="image/*"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            profilePicture: e.target.files[0],
                          }))
                        }
                      />
                    </div>
                  </div>

                  {/* Documents Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Documents
                    </label>
                    <div
                      className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-white hover:border-gray-400 transition cursor-pointer"
                      onClick={() =>
                        document.getElementById("documentUpload").click()
                      }
                    >
                      <input
                        id="documentUpload"
                        type="file"
                        name="documents"
                        multiple
                        accept=".pdf,.doc,.docx,.jpg,.png"
                        className="hidden"
                        onChange={(e) => {
                          const newFiles = Array.from(e.target.files);
                          setFormData((prev) => ({
                            ...prev,
                            documents: [...(prev.documents || []), ...newFiles],
                          }));
                        }}
                      />
                      <div className="text-center text-sm text-gray-500">
                        Click to upload or drag & drop files here
                      </div>
                    </div>

                    {formData.documents?.length > 0 && (
                      <ul className="mt-5 space-y-2 text-sm text-gray-700 max-h-52 overflow-y-auto bg-gray-50 p-2 rounded-md">
                        {formData?.documents.map((doc, index) => (
                          <li
                            key={index}
                            className="flex justify-between items-center"
                          >
                            <span className="truncate">{doc.fileName}</span>
                            <button
                              type="button"
                              className="text-red-500 text-xs hover:underline"
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  documents: prev.documents.filter(
                                    (_, i) => i !== index
                                  ),
                                }))
                              }
                            >
                              <IoMdRemoveCircleOutline size={15} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <Input
                    label="Employee ID"
                    name="empId"
                    value={formData?.empId ?? ""}
                    onChange={handleChange}
                    disabled
                  />
                  <Input
                    label="First Name"
                    name="firstName"
                    value={formData?.firstName ?? ""}
                    onChange={handleChange}
                  />
                  <Input
                    label="Last Name"
                    name="lastName"
                    value={formData?.lastName ?? ""}
                    onChange={handleChange}
                  />
                  <Input
                    label="Email"
                    name="email"
                    value={formData?.email ?? ""}
                    onChange={handleChange}
                  />

                  <Input
                    label="Contact Number"
                    name="contactNumber"
                    value={formData?.contactNumber ?? ""}
                    onChange={handleChange}
                  />
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        variant="outline"
                        className="w-full justify-start bg-[#f0f0f1] h-14"
                      >
                        {formData.department || "Select Department"}
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu
                      className="max-h-48 overflow-auto"
                      aria-label="Departments"
                      onAction={(key) =>
                        setFormData((prev) => ({ ...prev, department: key }))
                      }
                    >
                      {departments.map((dept) => (
                        <DropdownItem key={dept}>{dept}</DropdownItem>
                      ))}
                    </DropdownMenu>
                  </Dropdown>
                </div>

                <div className="space-y-4">
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        variant="outline"
                        className="w-full justify-start bg-[#f0f0f1] h-14"
                      >
                        {formData.designation || "Select Designation"}
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu
                      className="max-h-48 overflow-auto"
                      aria-label="Designations"
                      onAction={(key) =>
                        setFormData((prev) => ({ ...prev, designation: key }))
                      }
                    >
                      {designations.map((role) => (
                        <DropdownItem key={role}>{role}</DropdownItem>
                      ))}
                    </DropdownMenu>
                  </Dropdown>

                  <Input
                    label="Date of Joining"
                    name="dateOfJoining"
                    value={formData?.dateOfJoining ?? ""}
                    onChange={handleChange}
                  />
                  <Input
                    label="Reporting Manager (Employee ID)"
                    name="reportingManager"
                    value={formData?.reportingManager ?? ""}
                    onChange={handleChange}
                  />
                  <Input
                    label="Address"
                    name="address"
                    value={formData?.address ?? ""}
                    onChange={handleChange}
                  />
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        variant="outline"
                        className="w-full justify-start bg-[#f0f0f1] h-14"
                      >
                        {formData.emergencyContactPerson ||
                          "Select Emergency Contact Person"}
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu
                      className="max-h-48 overflow-auto"
                      aria-label="Emergency Contact Person"
                      onAction={(key) =>
                        setFormData((prev) => ({
                          ...prev,
                          emergencyContactPerson: key,
                        }))
                      }
                    >
                      {emergencyContacts.map((relation) => (
                        <DropdownItem key={relation}>{relation}</DropdownItem>
                      ))}
                    </DropdownMenu>
                  </Dropdown>

                  <Input
                    label="Emergency Contact Number"
                    name="emergencyContactNumber"
                    value={formData?.emergencyContactNumber ?? ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button
                  className="bg-primary text-background"
                  size="sm"
                  type="submit"
                >
                  <IoMdPersonAdd /> Submit Changes
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
