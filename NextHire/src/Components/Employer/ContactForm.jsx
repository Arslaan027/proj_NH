import { ArrowRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { submitJob } from "../../Services/apis";
import {
  generateJobId,
  getPrefilledJobForm,
  resetJobForm,
} from "../../Services/UtilityFunctions";

const ContactForm = () => {
  const token = localStorage.getItem("jobToken");

  const [jobForm, setJobForm] = useState({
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
    ...getPrefilledJobForm(token),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Always regenerate JobId on mount
    setJobForm((prev) => ({ ...prev, JobId: generateJobId() }));
  }, []);

  const handleInputChange = (field, value) => {
    setJobForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const data = await submitJob(jobForm);
      setIsSubmitting(false);

      if (data.success) {
        if (data.token) localStorage.setItem("jobToken", data.token);
        alert("Job added successfully!");
        setJobForm(resetJobForm(data.token || token));
      } else {
        alert("Error adding job: " + data.message);
      }
    } catch (err) {
      setIsSubmitting(false);
      alert("Something went wrong!");
    }
  };

  const fields = [
    {
      id: "JobId",
      label: "Job ID *",
      type: "text",
      required: true,
      disabled: true,
    },
    { id: "JobTitle", label: "Job Title *", type: "text", required: true },
    {
      id: "JobLocation",
      label: "Job Location *",
      type: "text",
      required: true,
    },
    { id: "PayRate", label: "Pay Rate *", type: "text", required: true },
    {
      id: "JobType",
      label: "Job Type *",
      type: "select",
      required: true,
      options: ["Full-time", "Part-time", "Contract", "Internship"],
    },
    {
      id: "SkillSetNeeded",
      label: "Skills Needed *",
      type: "text",
      required: true,
    },
    {
      id: "WorkMode",
      label: "Work Mode *",
      type: "select",
      required: true,
      options: ["Remote", "Onsite", "Hybrid"],
    },
    {
      id: "CompanyName",
      label: "Company Name *",
      type: "text",
      required: true,
    },
    {
      id: "CompanyLocation",
      label: "Company Location *",
      type: "text",
      required: true,
    },
    {
      id: "PostersName",
      label: "Job Poster Name *",
      type: "text",
      required: true,
    },
    {
      id: "PostersContactNumber",
      label: "Poster Phone Number *",
      type: "tel",
      required: true,
    },
    {
      id: "PostersContactEmail",
      label: "Poster Email *",
      type: "email",
      required: true,
    },
  ];

  const textareaFields = [
    {
      id: "Description",
      label: "Job Description *",
      type: "textarea",
      required: true,
    },
  ];

  return (
    <section className="py-10 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Start Hiring Right Away
          </h2>
          <p className="text-md text-gray-600">
            Fill out the details below to post a new job (Contact NextHire to
            make the Posted Job Live).
          </p>
        </motion.div>

        <motion.div
          className="bg-white rounded-xl shadow-lg p-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fields.map((field, index) => (
                <motion.div
                  key={field.id}
                  custom={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-medium text-gray-700"
                  >
                    {field.label}
                  </label>
                  {field.type === "select" ? (
                    <select
                      id={field.id}
                      required={field.required}
                      value={jobForm[field.id]}
                      onChange={(e) =>
                        handleInputChange(field.id, e.target.value)
                      }
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-600"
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
                      id={field.id}
                      type={field.type}
                      required={field.required}
                      disabled={field.disabled}
                      value={jobForm[field.id]}
                      onChange={(e) =>
                        handleInputChange(field.id, e.target.value)
                      }
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-600"
                    />
                  )}
                </motion.div>
              ))}
            </div>

            {textareaFields.map((field, index) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <label
                  htmlFor={field.id}
                  className="block text-sm font-medium text-gray-700"
                >
                  {field.label}
                </label>
                <textarea
                  id={field.id}
                  rows={5}
                  required={field.required}
                  value={jobForm[field.id]}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-600"
                />
              </motion.div>
            ))}

            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center px-12 py-3 text-white bg-primary hover:bg-green-600 rounded-lg font-medium disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    Submit Job
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
