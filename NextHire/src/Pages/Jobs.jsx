import React, { useState, useEffect } from "react";
import JobsHeroComponent from "../Components/Jobs/JobsHeroComponent";
import JobListingCluster from "../Components/Jobs/JobListingCluster";
import { getAllJobs } from "../Services/apis";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  // ✅ Fetch jobs from API once
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await getAllJobs();
        if (response?.success && Array.isArray(response.data)) {
          const mapped = response.data.map((job) => ({
            id: job.id,
            jobId: job.JobId,
            title: job.JobTitle,
            company: job.CompanyName,
            location: job.JobLocation,
            salary: job.PayRate,
            type: job.JobType,
            department: job.Department || "",
            description: job.Description,
            skills: job.SkillSetNeeded
              ? job.SkillSetNeeded.split(",").map((s) => s.trim())
              : [],
            posted: new Date(job.createdAt).toLocaleDateString(),
          }));
          setJobs(mapped);
          setFilteredJobs(mapped);
        }
      } catch (err) {
        console.error("Error fetching jobs:", err);
      }
    };

    fetchJobs();
  }, []);

  // ✅ Filter logic (runs whenever filters change)
  useEffect(() => {
    const filtered = jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesLocation =
        !locationFilter ||
        job.location.toLowerCase().includes(locationFilter.toLowerCase());

      const matchesDepartment =
        !departmentFilter ||
        job.department.toLowerCase() === departmentFilter.toLowerCase();

      const matchesType =
        !typeFilter || job.type.toLowerCase() === typeFilter.toLowerCase();

      return matchesSearch && matchesLocation && matchesDepartment && matchesType;
    });

    setFilteredJobs(filtered);
  }, [jobs, searchTerm, locationFilter, departmentFilter, typeFilter]);

  return (
    <div className="min-h-screen bg-gray-50">
      <JobsHeroComponent
        jobs={jobs}
        filteredJobs={filteredJobs}
        searchTerm={searchTerm}
        locationFilter={locationFilter}
        departmentFilter={departmentFilter}
        typeFilter={typeFilter}
        setSearchTerm={setSearchTerm}
        setLocationFilter={setLocationFilter}
        setDepartmentFilter={setDepartmentFilter}
        setTypeFilter={setTypeFilter}
      />

      {/* ✅ Pass filtered jobs only */}
      <JobListingCluster
        jobs={filteredJobs}
        setSearchTerm={setSearchTerm}
        setLocationFilter={setLocationFilter}
        setDepartmentFilter={setDepartmentFilter}
        setTypeFilter={setTypeFilter}
      />
    </div>
  );
};

export default Jobs;
