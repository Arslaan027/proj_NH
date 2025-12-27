import React, { useEffect, useState } from "react";
import {
  BadgeCheck,
  Briefcase,
  BriefcaseBusiness,
  Building2,
  Home,
  Mail,
  Phone,
  User2,
  UserCheck,
} from "lucide-react";

const UserDashRightSectionDetails = ({ employeeDate }) => {
  const [managerName, setManagerName] = useState();

  useEffect(() => {
    if (!employeeDate?.reportingManager) return;

    const fetchManagerName = async () => {
      try {
        const res = await fetch(
          `https://api.nexthirerecruitment.co.uk/ESSController/employees/${employeeDate.reportingManager}`
        );
        const data = await res.json();
        setManagerName(data.fullName);
      } catch (error) {
        console.error("Error fetching manager data:", error);
      }
    };

    fetchManagerName();
  }, [employeeDate?.reportingManager]);

  // Add this check at the beginning to prevent early render
  if (!employeeDate) return null;

  return (
    <div className=" p-6 rounded-2xl border">
      <h3 className="text-xl font-semibold mb-4 text-[#11254A]">
        Employee Details
      </h3>
      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2">
          <BadgeCheck size={16} className="text-gray-500" />
          <span className="text-gray-500">Employee ID:</span>
          <span className="font-medium ml-auto">{employeeDate.empId}</span>
        </div>
        <div className="flex items-center gap-2">
          <UserCheck size={16} className="text-gray-500" />
          <span className="text-gray-500">Employee Name:</span>
          <span className="font-medium ml-auto">{employeeDate.fullName}</span>
        </div>
        <div className="flex items-center gap-2">
          <User2 size={16} className="text-gray-500" />
          <span className="text-gray-500">Reporting Manager:</span>
          <span className="font-medium ml-auto">{managerName}</span>
        </div>
        <div className="flex items-center gap-2">
          <BriefcaseBusiness size={16} className="text-gray-500" />
          <span className="text-gray-500">Designation:</span>
          <span className="font-medium ml-auto">
            {employeeDate.designation}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Building2 size={16} className="text-gray-500" />
          <span className="text-gray-500">Department:</span>
          <span className="font-medium ml-auto">{employeeDate.department}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail size={16} className="text-gray-500" />
          <span className="text-gray-500">Email:</span>
          <span className="font-medium ml-auto">{employeeDate.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={16} className="text-gray-500" />
          <span className="text-gray-500">Contact:</span>
          <span className="font-medium ml-auto">
            {employeeDate.contactNumber}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Home size={16} className="text-gray-500" />
          <span className="text-gray-500">Address:</span>
          <span className="font-medium ml-auto text-right">
            {employeeDate.address}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Date of Joining:</span>
          <span className="font-medium ml-auto">
            {new Date(employeeDate.dateOfJoining).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Status:</span>
          <span className="font-medium ml-auto text-green-600">Active</span>
        </div>
      </div>
    </div>
  );
};

export default UserDashRightSectionDetails;
