import React, { useState } from "react";
import JobDetailsModal from "../../Models/JobDetailsModal";
import { ArrowRight, Clock, MapPin, PoundSterling, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { maskText } from "../../Services/UtilityFunctions";

const JobListingCluster = ({ jobs = [], jobsPerPage = 6 }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "", visible: false });

  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const indexOfLastJob = currentPage * jobsPerPage;
  const currentJobs = jobs.slice(indexOfLastJob - jobsPerPage, indexOfLastJob);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openModal = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedJob(null);
    setIsModalOpen(false);
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type, visible: true });
    setTimeout(() => {
      setToast({ message: "", type: "", visible: false });
    }, 3000);
  };

  const saveJob = (job) => {
    try {
      const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
      const alreadySaved = savedJobs.some((j) => j.id === job.id);

      if (alreadySaved) {
        showToast("This job is already saved.", "warning");
        return;
      }

      const updatedJobs = [...savedJobs, job];
      localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
      showToast("Job saved successfully!", "success");
    } catch (error) {
      console.error("Error saving job:", error);
      showToast("Error saving job.", "error");
    }
  };

  // Animation variants for job cards
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900">Latest Job Opportunities</h2>
        <p className="text-gray-600 mt-2">Explore curated jobs that match your skills and interests</p>
      </div>

      {/* Job Cards with staggered animation */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-5"
      >
        {currentJobs.map((job) => (
          <motion.div
            key={job.id}
            variants={cardVariants}
            className="bg-white rounded-lg border border-gray-200 p-4 md:p-5"
            whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
          >
            <div className="flex flex-col lg:flex-row justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {job.company[0]}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                      <p className="text-primary font-medium text-sm">{maskText(job.company)}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 text-xs bg-gray-100 rounded-full">{job.type}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 text-gray-600 text-sm">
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

                <p className="text-gray-700 text-sm mb-3 line-clamp-2">{job.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-xs border rounded-full text-gray-600 bg-gray-50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                <button
                  onClick={() => openModal(job)}
                  className="px-4 py-2 bg-primary hover:bg-green-700 text-white rounded-lg flex items-center justify-center text-sm"
                >
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </button>

                <button
                  onClick={() => saveJob(job)}
                  className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100 text-sm"
                >
                  Save Job
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-3 py-1 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300"
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(
              (page) =>
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
            )
            .map((page, idx, arr) => (
              <React.Fragment key={page}>
                {idx > 0 && page - arr[idx - 1] > 1 && <span className="px-2">...</span>}
                <button
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-1 rounded-md ${
                    page === currentPage
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {page}
                </button>
              </React.Fragment>
            ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-3 py-1 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300"
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      <JobDetailsModal job={selectedJob} isOpen={isModalOpen} onClose={closeModal} />

      {/* AnimatePresence Toast */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-5 py-3 rounded-lg text-white text-sm font-medium shadow-md ${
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
    </section>
  );
};

export default JobListingCluster;
