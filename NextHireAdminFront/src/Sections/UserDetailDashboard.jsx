import React, { useState } from "react";
// import user from "../Media/profilePP.jpg";
import user from "../Media/new.png";
import { fetchPunchDataWithCounters } from "../Utils/fetchPunchDataWithCounters";

const UserDetailDashboard = ({ statCards, employeeDate }) => {
  if (!employeeDate) return null;

  return (
    <div className="lg:col-span-2  p-6 rounded-2xl border">
      <div className="flex items-center justify-between gap-6 mb-8">
        <img
          src={user}
          className="w-28 h-28 rounded-full object-cover shadow-lg border-4 border-white"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            {employeeDate.fullName}
          </h2>
          <p className="text-lg text-right text-gray-500 mt-1">
            {employeeDate.designation}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className="border-1 text-gray-800/80 rounded-2xl p-4  duration-300"
          >
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium text-gray-800/70">
                {card.label}
              </p>
              <span className="text-gray-800/60">{card.icon}</span>
            </div>
            <p className="text-2xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDetailDashboard;
