import React from "react";
import { useAuth } from "../Utils/AuthContext";
import { FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AiOutlineLogout } from "react-icons/ai";

const NavProfile = () => {
  const { logout, user } = useAuth();
  console.log({ user });
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="absolute right-0 top-12 w-72 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden animate-fadeIn">
      {/* Profile Info */}
      <div className="p-4 text-center border-b border-gray-100">
        <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gray-100 border-1 border-[#11254A] flex items-center justify-center">
          <FaUser className="text-[#11254A] text-xl" />
        </div>
        {/* Name */}
        <h2 className="text-lg font-semibold text-[#11254A] tracking-wide uppercase font-roboto">
          {user.fullName}
        </h2>

        {/* Employee ID */}
        <p className="text-xs text-gray-500 font-roboto tracking-wide mt-0.5">
          Admin ID: {user.admin_id}
        </p>

        {/* Email */}
        <p className="text-xs text-gray-400 font-roboto mt-1 truncate max-w-[85%] mx-auto">
          Name: {user.adminName}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="p-4">
        <button
          onClick={handleLogout}
          className="font-roboto w-full py-2 px-4 flex items-center justify-center gap-2 rounded-md text-sm font-medium bg-primary text-white hover:bg-[#59ae6e] transition-colors"
        >
          <AiOutlineLogout className="text-base" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default NavProfile;
