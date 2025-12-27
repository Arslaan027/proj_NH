import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { FaRegEye, FaUser } from "react-icons/fa";
import LodingSpinner from "../Utils/LodingSpinner";

import {
  Mail,
  Phone,
  Building2,
  UserCog,
  Key,
  CalendarCheck,
  ShieldCheck,
  UserCheck,
  MapPin,
  Users,
  PhoneCall,
  Clock3,
} from "lucide-react";
import ViewDocumentPassCodeModel from "../Models/ViewDocumentPassCodeModel";

export default function IndividualEmployeeDetailsPage() {
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [selectedDocUrl, setSelectedDocUrl] = useState(null);
  const { empId } = useParams();
  const [employee, setEmployee] = useState(null);
  const icons = [
    <Mail size={30} />,
    <Phone size={30} />,
    <Building2 size={30} />,
    <UserCog size={30} />,
    <Key size={30} />,
    <CalendarCheck size={30} />,
    <ShieldCheck size={30} />,
    <UserCheck size={30} />,
    <MapPin size={30} />,
    <Users size={30} />,
    <PhoneCall size={30} />,
    <Clock3 size={30} />,
  ];
  useEffect(() => {
    axios
      .get(`https://api.nexthirerecruitment.co.uk/ESSController/employees/${empId}`)
      .then((res) => setEmployee(res.data))
      .catch((err) => console.error(err));
  }, [empId]);

  if (!employee)
    return (
      <div className="text-center py-10 text-gray-500">
        <LodingSpinner />
      </div>
    );

  const profilePic = employee.documents?.find((doc) =>
    doc.fileName.toLowerCase().includes("profilepic")
  );

  return (
    <>
      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-5xl shadow-lg">
            <FaUser />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            {employee.fullName}
          </h2>
          <p className="text-sm text-gray-500">Employee ID: {employee.empId}</p>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          {[
            ["Email", employee.email],
            ["Contact Number", employee.contactNumber],
            ["Department", employee.department],
            ["Designation", employee.designation],
            ["Access Role", employee.accessRole],
            [
              "Date of Joining",
              new Date(employee.dateOfJoining).toLocaleDateString(),
            ],
            ["Status", employee.status],
            ["Reporting Manager", employee.reportingManager],
            ["Address", employee.address],
            ["Emergency Contact", employee.emergencyContactPerson],
            ["Emergency Number", employee.emergencyContactNumber],
            [
              "Employee Added At",
              new Date(employee.createdAt).toLocaleString(),
            ],
          ].map(([label, value], index) => (
            <div
              key={index}
              className={`flex items-start gap-4 p-5 rounded-xl shadow-lg bg-white/60 backdrop-blur-md border border-gray-100 transition-all hover:shadow-xl`}
            >
              <div className="flex items-center gap-4 p-2">
                <div className="text-black flex items-center justify-center">
                  {icons[index]}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">{label}</p>
                  <p className="text-base font-semibold text-gray-800">
                    {value || <span className="italic text-gray-400">N/A</span>}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Documents */}
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Documents
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {employee.documents && employee.documents.length > 0 ? (
              employee.documents.map((doc, index) => (
                <div
                  key={index}
                  className="group flex items-center justify-between bg-white border border-gray-200 rounded-2xl shadow-sm p-4 hover:shadow-md transition"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-600 rounded-full text-xs font-bold">
                      {doc.fileName.split(".").pop().toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-800 group-hover:text-gray-600 transition">
                        {doc.fileName}
                      </span>
                      <span className="text-sm text-gray-500">
                        Click to view
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedDocUrl(doc.url);
                      setShowPasscodeModal(true);
                    }}
                    className="text-gray-500 hover:text-gray-700 text-sm font-medium"
                  >
                    <FaRegEye size={20} />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-gray-500 col-span-full">
                No documents uploaded.
              </div>
            )}
          </div>
        </div>
        {showPasscodeModal && (
          <ViewDocumentPassCodeModel
            setShowPasscodeModal={setShowPasscodeModal}
            selectedDocUrl={selectedDocUrl}
          />
        )}
      </div>
    </>
  );
}
