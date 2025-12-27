import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../Utils/AuthContext";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Building2, CalendarDays, Phone, User } from "lucide-react";
import MyTeamEmployeeModel from "../Models/MyTeamEmployeeModel";

const MyTeamTable = () => {
  const { user } = useAuth();
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);

  const fetchTeamMembers = async () => {
    try {
      const token = sessionStorage.getItem("token");
      if (!user?.empId || !token) {
        alert("Session expired. Please log in again.");
        return;
      }

      const res = await axios.get(
        `https://api.nexthirerecruitment.co.uk/ESSController/employees/reportingManager/${user.empId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTeamMembers(res.data || []);
    } catch (error) {
      console.error("Failed to fetch team members:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#11254A]">👥 My Team</h2>
        <p className="text-gray-500 text-sm">Team members reporting to you</p>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500 text-lg animate-pulse">
          Loading team members...
        </div>
      ) : teamMembers.length === 0 ? (
        <div className="text-center py-10 text-gray-500 text-lg">
          No team members found.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((emp) => (
            <div
              key={emp.id}
              onClick={() => setSelectedMember(emp)}
              className="relative bg-white rounded-2xl shadow-md border border-gray-100 p-6 transition-all duration-200 hover:scale-[1.02] hover:shadow-xl cursor-pointer overflow-hidden"
            >
              {/* Large faded background icon */}
              <User
                size={180}
                className="absolute bottom-2 right-3 text-gray-300 opacity-20 pointer-events-none"
              />

              {/* Foreground content */}
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="text-[#11254A] font-semibold text-lg truncate">
                  {emp.fullName}
                </div>
                <div className="text-xs bg-[#11254A] text-white px-2 py-1 rounded-full">
                  {emp.empId}
                </div>
              </div>

              <div className="text-sm space-y-2 text-left text-gray-600 relative z-10">
                <div className="flex items-start gap-2">
                  <Mail size={16} className="text-gray-400 mt-0.5" />
                  <span className="font-medium text-gray-700">{emp.email}</span>
                </div>

                <div className="flex items-start gap-2">
                  <Building2 size={16} className="text-gray-400 mt-0.5" />
                  <span>
                    {emp.department} — {emp.designation}
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <CalendarDays size={16} className="text-gray-400 mt-0.5" />
                  <span>
                    DOJ:{" "}
                    <span className="text-gray-700">
                      {new Date(emp.dateOfJoining).toLocaleDateString()}
                    </span>
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <Phone size={16} className="text-gray-400 mt-0.5" />
                  <span>{emp.contactNumber}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Animated Modal */}
      <MyTeamEmployeeModel
        selectedMember={selectedMember}
        setSelectedMember={setSelectedMember}
      />
    </div>
  );
};

export default MyTeamTable;
