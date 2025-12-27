import { useEffect, useState } from "react";
import axios from "axios";
import { FaUser } from "react-icons/fa";

export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("https://api.nexthirerecruitment.co.uk/api/jcr/jobs-all");
        if (!response.ok) {
          throw new Error("Failed to fetch jobs");
        }
        const result = await response.json();

        // Adjust based on actual API structure
        const dataArray = Array.isArray(result) ? result : result.data;

        if (!Array.isArray(dataArray)) {
          throw new Error("Jobs data is not an array");
        }

        const formatted = dataArray.map((job, index) => ({
          id: index + 1,
          jobId: job.JobId,
          title: job.JobTitle,
          location: job.JobLocation,
          payRate: job.PayRate,
          jobType: job.JobType,
          description: job.Description,
          skillSetNeeded: job.SkillSetNeeded,
          isActive: job.IsActive,
          workMode: job.WorkMode,
          companyName: job.CompanyName,
          companyLocation: job.CompanyLocation,
          isBlackListed: job.IsBlackListed,
          posterName: job.PostersName,
          posterContactNumber: job.PostersContactNumber,
          posterContactEmail: job.PostersContactEmail,
          isDeleted: job.IsDeleted,
        }));

        setEmployees(formatted);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      }
    };

    fetchEmployees();
  }, []);

  return employees;
};

export const PlusIcon = ({ size = 24, width, height, ...props }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size || height}
      role="presentation"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
      >
        <path d="M6 12h12" />
        <path d="M12 18V6" />
      </g>
    </svg>
  );
};

export const VerticalDotsIcon = ({ size = 24, width, height, ...props }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size || height}
      role="presentation"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
        fill="currentColor"
      />
    </svg>
  );
};

export const SearchIcon = (props) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M22 22L20 20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

export const ChevronDownIcon = ({ strokeWidth = 1.5, ...otherProps }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...otherProps}
    >
      <path
        d="m19.92 8.95-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

export function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

export const departments = [
  "Accounts",
  "Admin",
  "AQMS",
  "Brand Communication",
  "Calibration",
  "Customer Support",
  "Graphic Designing",
  "HR",
  "HR Analyst",
  "IT",
  "Operations",
  "Packing",
  "Piezo meter",
  "Production",
  "R&D",
  "Recovery",
  "Sales",
  "Sales Operations",
  "Soldering",
  "Store",
  "Tender",
  "Water Analyzer",
];

export const designations = [
  "Associate Engineer Jr.",
  "Coordinator",
  "Deputy Manager",
  "Director",
  "Driver",
  "Executive",
  "General Manager",
  "House Keeping",
  "Jr. Engineer",
  "Jr. Executive",
  "Manager",
  "Marketing & Communication - Manager",
  "Project Manager",
  "Reception",
  "Resident Engineer",
  "Security",
  "Sr. Engineer",
  "Sr. Executive",
  "Sr. Manager",
  "Sr. Sales Engineer",
  "Supervisor",
];

export const emergencyContacts = [
  "Parent",
  "Sibling",
  "Friend",
  "Family",
  "Colleague",
  "Others",
];
