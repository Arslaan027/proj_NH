import React, { useRef, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../Utils/AuthContext";
import { GoRows } from "react-icons/go";
import { RiAdminLine } from "react-icons/ri";
import { RiInboxLine, RiTeamLine, RiBuildingLine   } from "react-icons/ri";
import { HiOutlineDocumentCheck } from "react-icons/hi2";

import { FaUserTie } from "react-icons/fa";

const navItems = [
  { label: `Dashboard`, icon: GoRows, to: "/" },
  { label: "Job Requests", icon: RiInboxLine, to: "/job_requests" },
  { label: "User Pool", icon: RiTeamLine, to: "/user_pool" },
  { label: "Featured Candidates", icon: FaUserTie, to: "/featured_candidate" },
  {
    label: "Registered Company",
    icon: RiBuildingLine,
    to: "/registered_company",
  },
  // {
  //   label: "Job Applications",
  //   icon: HiOutlineDocumentCheck  ,
  //   to: "/___",
  // },
  { label: "Admin Creation", icon: RiAdminLine, to: "/admin_creation" },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        isOpen
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <aside
      ref={sidebarRef}
      className={`fixed z-50 top-0 left-0 h-full  w-72 bg-white border-r border-gray-200 text-gray-600 flex flex-col  transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Top Logo & Title */}
      <div className="flex flex-col justify-between h-full">
        <div className="px-6 py-3 border-b border-white/40 flex items-center gap-1 justify-start border-b-gray-200">
          <div className="relative w-12">
            <img
              src="/favicon.svg"
              alt="Logo"
              className="w-full h-full object-contain rounded-full"
            />
            <span className="absolute inset-0 rounded-full animate-pulse bg-white/5" />
          </div>
          <h1 className=" text-left text-2xl font-bold tracking-wide leading-tight whitespace-nowrap font-roboto text-gray-700/60">
            Monito<span className="text-[#2bb24d]">Next</span>
            <br />
            <span className="block text-xs font-medium text-gray-500/40 tracking-normal -mt-2">
              Monitoring Dashboard
            </span>
          </h1>
        </div>

        {/* Navigation Items */}
        <nav className="px-5 space-y-2">
          <p className="font-semibold text-gray-300 text-sm mb-3 uppercase tracking-wide">
            WorkSpace
          </p>
          {navItems
            // .filter((item) => item.roles.includes(user?.role))
            .map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to;
              return (
                <NavLink
                  key={index}
                  to={item.to}
                  onClick={onClose} // 👈 Close the sidebar when link is clicked
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg font-roboto transition-all duration-200  text-sm ${
                    isActive
                      ? "bg-[#2bb24d]/75 text-white shadow-md"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <Icon size={20} className="shrink-0" />
                  <span className="tracking-wide">{item.label}</span>
                </NavLink>
              );
            })}
        </nav>
        {/* Footer */}
        <div className="px-6 py-4 text-xs text-gray-500 border-t border-gray-200 text-center">
          Powered by{" "}
          <span className="font-semibold text-primary">
            NextHire Recruitment
          </span>{" "}
          <br />
          MonitoNext{" "}
          <span className="text-xs font-roboto font-semibold text-gray-500">
            version 0.1
          </span>{" "}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
