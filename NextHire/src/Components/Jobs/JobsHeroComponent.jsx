import { Bookmark, Search } from "lucide-react";
import React, { useState, useEffect } from "react";
import heroImage from "../../assets/job.jpg";
import { motion } from "framer-motion";
import SavedJobsModal from "../../Models/SavedJobsModal"; 
import { getJobLocations } from "../../Services/apis"; 

const JobsHeroComponent = ({
  filteredJobs,
  searchTerm,
  locationFilter,
  departmentFilter,
  typeFilter,
  jobs,
  setTypeFilter,
  setDepartmentFilter,
  setLocationFilter,
  setSearchTerm,
}) => {
  const [isSavedJobsOpen, setIsSavedJobsOpen] = useState(false);
  const [locations, setLocations] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(true);

  const openSavedJobs = () => setIsSavedJobsOpen(true);
  const closeSavedJobs = () => setIsSavedJobsOpen(false);

  const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

  // Static UK cities to merge with API
  const staticLocations = [
    "Dunstable",
    "Leighton Buzzard",
    "Milton Keynes",
    "Hemel Hempstead",
    "St Albans",
    "Watford",
    "Stevenage",
    "Hitchin",
    "Bedford",
    "Aylesbury",
    "Harlow",
    "Letchworth",
    "Biggleswade",
    "Flitwick",
    "Harpenden",
  ];

  // Fetch API locations and merge with static
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await getJobLocations();
        let apiLocations = [];

        if (res?.success && Array.isArray(res.data)) {
          apiLocations = res.data;
        }

        // Merge static + API locations, remove duplicates, sort alphabetically
        const combinedLocations = Array.from(
          new Set([...apiLocations, ...staticLocations])
        ).sort((a, b) => a.localeCompare(b));

        setLocations(combinedLocations);
      } catch (err) {
        console.error("Failed to fetch job locations:", err);
        setLocations(staticLocations.sort((a, b) => a.localeCompare(b)));
      } finally {
        setLoadingLocations(false);
      }
    };

    fetchLocations();
  }, []);

  return (
    <div>
      <section
        className="relative bg-cover bg-center md:h-[85vh] h-auto md:p-0 p-10 flex flex-col justify-center items-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>

        <div className="relative text-center text-gray-700 z-20 w-full flex flex-col items-center">
          <motion.h1
            className="md:text-6xl text-4xl font-bold mb-2 text-white mt-20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 120 }}
          >
            Find Your Next Opportunity
          </motion.h1>

          <motion.p
            className="text-md mb-8 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Discover amazing career opportunities from leading companies
          </motion.p>

          <motion.div
            className="md:w-[80%] w-[100%] max-w-[1100px] bg-white/70 rounded-2xl p-6 z-20 shadow-lg mt-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, type: "spring", stiffness: 100 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Job title, company, or skills"
                  className="pl-10 p-3 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* ✅ Locations dropdown */}
              <select
                className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                <option value="">All Locations</option>
                {loadingLocations ? (
                  <option disabled>Loading...</option>
                ) : (
                  locations.map((loc) => (
                    <option key={loc} value={loc} className="h-10">
                      {loc}
                    </option>
                  ))
                )}
              </select>

              <select
                className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
              >
                <option value="">All Departments</option>
                <option value="Accountancy & Finance">Accountancy & Finance</option>
                <option value="Catering & Hospitality">Catering & Hospitality</option>
                <option value="Commercial">Commercial</option>
                <option value="Driving">Driving</option>
                <option value="Engineering & Technical">Engineering & Technical</option>
                <option value="Industrial">Industrial</option>
                <option value="IT">IT</option>
              </select>

              <select
                className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Currently: {jobs.length} Active jobs
              </p>
              <div className="flex gap-2">
                <button
                  onClick={openSavedJobs}
                  className="flex items-center p-2 border rounded-lg text-gray-700 hover:bg-gray-100 cursor-pointer text-xs"
                >
                  <Bookmark className="h-4 w-4 mr-1 mt-0.5" /> Saved Jobs
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SavedJobsModal
        isOpen={isSavedJobsOpen}
        onClose={closeSavedJobs}
        savedJobs={savedJobs}
        onJobSelect={(job) => console.log("Clicked saved job:", job)}
      />
    </div>
  );
};

export default JobsHeroComponent;
