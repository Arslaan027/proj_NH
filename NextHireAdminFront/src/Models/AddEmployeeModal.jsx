import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { addJob } from "../Utils/APIServices"; // Import your API function

const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariant = {
  hidden: { opacity: 0, y: "-10%" },
  visible: { opacity: 1, y: "0%" },
  exit: { opacity: 0, y: "-10%" },
};

const generateJobId = () => "JOB-" + Math.floor(1000 + Math.random() * 9000);

export default function AddEmployeeModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    JobId: generateJobId(),
    JobTitle: "",
    JobLocation: "",
    PayRate: "",
    JobType: "",
    Description: "",
    SkillSetNeeded: "",
    WorkMode: "",
    CompanyName: "",
    CompanyLocation: "",
    PostersName: "",
    PostersContactNumber: "",
    PostersContactEmail: "",
    IsActive: true, // default true
    IsBlackListed: false, // default false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) setFormData((prev) => ({ ...prev, JobId: generateJobId() }));
  }, [isOpen]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const response = await addJob(formData);

    setIsSubmitting(false);

    if (response.success) {
      alert("✅ Job added successfully!");
      setFormData({
        JobId: generateJobId(),
        JobTitle: "",
        JobLocation: "",
        PayRate: "",
        JobType: "",
        Description: "",
        SkillSetNeeded: "",
        WorkMode: "",
        CompanyName: "",
        CompanyLocation: "",
        PostersName: "",
        PostersContactNumber: "",
        PostersContactEmail: "",
        IsActive: false,
        IsBlackListed: false,
      });
      onClose();
    } else {
      alert(`❌ Failed to add job: ${response.message}`);
    }
  };

  const fields = [
    { id: "JobId", label: "Job ID", type: "text", disabled: true },
    { id: "JobTitle", label: "Job Title", type: "text" },
    { id: "JobLocation", label: "Job Location", type: "text" },
    { id: "PayRate", label: "Pay Rate", type: "text" },
    {
      id: "JobType",
      label: "Job Type",
      type: "select",
      options: ["Full-time", "Part-time", "Contract", "Internship"],
    },
    { id: "SkillSetNeeded", label: "Skills Needed", type: "text" },
    {
      id: "WorkMode",
      label: "Work Mode",
      type: "select",
      options: ["Remote", "Onsite", "Hybrid"],
    },
    { id: "CompanyName", label: "Company Name", type: "text" },
    { id: "CompanyLocation", label: "Company Location", type: "text" },
    { id: "PostersName", label: "Job Poster Name", type: "text" },
    { id: "PostersContactNumber", label: "Poster Phone", type: "tel" },
    { id: "PostersContactEmail", label: "Poster Email", type: "email" },
  ];

  const textareaFields = [{ id: "Description", label: "Job Description" }];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-sm p-4"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-xl shadow-xl max-w-3xl w-full p-6 max-h-[80vh] overflow-y-auto"
            variants={modalVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Add New Job</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <ArrowRight size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {fields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-gray-700">
                      {field.label}
                    </label>
                    {field.type === "select" ? (
                      <select
                        value={formData[field.id]}
                        disabled={field.disabled}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                      >
                        <option value="">Select {field.label}</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        value={formData[field.id]}
                        disabled={field.disabled}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                      />
                    )}
                  </div>
                ))}
              </div>

              {textareaFields.map((field) => (
                <div key={field.id}>
                  <label className="block text-sm font-medium text-gray-700">
                    {field.label}
                  </label>
                  <textarea
                    rows={4}
                    value={formData[field.id]}
                    onChange={(e) =>
                      handleInputChange(field.id, e.target.value)
                    }
                    className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                  />
                </div>
              ))}

              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Submit Job"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
