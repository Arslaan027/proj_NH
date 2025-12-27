import React, { useState, useRef, useEffect } from "react";
import { Bell, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import profilepic from "../Media/profilePP.jpg";
import NavProfile from "../Sections/NavProfile";
import NotificationPanel from "../Notifications/NotificationPanel";
import { useNotifications } from "../Notifications/NotificationContext";
import { RiNotification2Line, RiUser4Line } from "react-icons/ri";

const Navbar = ({ toggleSidebar }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { notifications, setNotifications } = useNotifications();
  const wrapperRef = useRef(null);
  const location = useLocation();

  const employee = {
    name: "Arslaan Ahmad",
    email: "arslaan@example.com",
    designation: "Software Engineer",
    avatar: profilepic,
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowProfile(false);
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getTitle = (path) => {
    switch (path) {
      case "/":
        return "Dashboard";
      case "/job_requests":
        return "Job Requests";
      case "/admin_creation":
        return "Create Admin";
      case "/user_pool":
        return "User Pool";
      case "/registered_company":
        return "Registered Company";
    }
  };

  const pageTitle = getTitle(location.pathname);
  // console.log(location.pathname);

  return (
    <div className="w-full sticky z-40 px-4 py-3 md:px-6 md:py-2 bg-white/60 backdrop-blur-md rounded-b-2xl shadow-md flex items-center justify-between">
      {/* Left Side: Menu & Title */}
      <div className="flex items-center gap-4 flex-grow">
        {/* Mobile Menu Button */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden text-[#11254A] p-2 rounded hover:bg-gray-100 transition"
        >
          <Menu size={26} />
        </button>

        {/* Dynamic Page Title */}
        <h1 className="text-xl md:text-2xl text-gray-700/70  tracking-wide font-roboto">
          {pageTitle}
        </h1>
      </div>

      {/* Right Side: Icons */}
      <div className="flex items-center gap-1 relative" ref={wrapperRef}>
        {/* Notification Icon */}
        <div
          onClick={() => {
            setShowNotifications((prev) => !prev);
            setShowProfile(false);
          }}
          className="relative p-2 rounded-full hover:bg-gray-100 cursor-pointer transition"
        >
          <RiNotification2Line className="text-[#11254A]/70" size={20} />
          {notifications.length > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#2bb24d] rounded-full animate-ping" />
          )}
        </div>

        {/* Notification Panel */}
        {showNotifications && (
          <NotificationPanel
            notifications={notifications}
            setNotifications={setNotifications}
            onClose={() => setShowNotifications(false)}
          />
        )}

        {/* Profile Avatar */}
        <div
          onClick={() => {
            setShowProfile((prev) => !prev);
            setShowNotifications(false);
          }}
          className="bg-white flex items-center justify-center cursor-pointer transition hover:bg-gray-100 p-2 rounded-full"
        >
          <RiUser4Line size={23} className="text-[#11254A]/70 text-lg" />
        </div>

        {/* Profile Dropdown */}
        {showProfile && <NavProfile employee={employee} />}
      </div>
    </div>
  );
};

export default Navbar;
