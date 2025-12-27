import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import LeaveApprovalCommentModel from "../Models/LeaveApprovalCommentModel";
import LeaveApprovalTable from "../Sections/LeaveApprovalTable";
import noleavefound from "../Media/noleave.jpg";
import { useNotifications } from "../Notifications/NotificationContext";
import { useAuth } from "../Utils/AuthContext";
import nodata from "../Media/nodata.svg";

const LeaveApprovalTableForManager = () => {
  const { user } = useAuth(); // ==> Authenticated manager data
  const { addNotification } = useNotifications(); // ==> Notification context method to trigger notification
  const [userData, setUserData] = useState(null); // ==> Employee and their leave data
  const [loading, setLoading] = useState(true); // ==> State for loading spinner
  const [selectedLeave, setSelectedLeave] = useState(null); // ==> Selected leave object for modal
  const [actionType, setActionType] = useState(""); // ==> Action type: "approved" or "rejected"
  const [comment, setComment] = useState(""); // ==> Manager's comment on leave
  const { empId } = useParams(); // ==> Extracting employee ID from URL
  console.log({ selectedLeave });
  useEffect(() => {
    // ==> Fetch employee details and their leave requests
    const getEmployee = async () => {
      try {
        const response = await fetch(
          `https://api.nexthirerecruitment.co.uk/ESSController/employees/${empId}`
        );
        const data = await response.json();
        setUserData(data);
      } catch (error) {
        console.warn("Error fetching employee", error);
      } finally {
        setLoading(false); // ==> Stop loading after API call
      }
    };
    getEmployee();
  }, [empId]);

  // ==> Trigger modal when action button clicked
  const handleActionClick = (leave, type) => {
    setSelectedLeave(leave);
    setActionType(type);
  };

  // ==> Submit approval/rejection along with manager comment
  const handleSubmit = async () => {
    if (!comment.trim()) return; // ==> Prevent empty comment

    const token = sessionStorage.getItem("token"); // ==> Retrieve JWT token

    if (!token) {
      alert("Unauthorized. No token found.");
      return;
    }

    // ==> Decode token to verify manager role
    const base64Payload = token.split(".")[1];
    const decodedPayload = JSON.parse(atob(base64Payload));

    if (decodedPayload.role !== "manager") {
      alert("Unauthorized. Only managers can perform this action.");
      return;
    }

    try {
      // ==> Update leave status in backend
      console.log("Submitting:", {
        leaveId: selectedLeave?.id,
        status: actionType,
        approverComments: comment,
      });

      const res = await fetch(
        "https://api.nexthirerecruitment.co.uk/ESSController/leaves/status",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            leaveId: selectedLeave.id,
            status: actionType,
            approverComments: comment,
          }),
        }
      );

      if (res.ok) {
        // ==> Update UI after successful status change
        setUserData((prev) => ({
          ...prev,
          leaves: prev.leaves.map((l) =>
            l.id === selectedLeave.id ? { ...l, status: actionType } : l
          ),
        }));

        // ==> Send notification to employee
        await addNotification({
          userId: user.empId,
          category: "Leave",
          empId: selectedLeave.empId,
          message: `Your leave request has been ${actionType} by your manager.`,
        });
      } else {
        console.error("Failed to update leave status");
      }
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setSelectedLeave(null);
      setComment("");
    }
  };

  // ==> Show loading state
  if (loading) return <div className="p-6">Loading leave data...</div>;

  // ==> Show fallback UI if no leaves found
  if (!userData?.leaves?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-600 font-medium py-16">
        <img src={nodata} alt="No data" className="h-64 opacity-30" />
        <p className="md:text-5xl text-3xl font-roboto text-gray-800/20 -mt-2 select-none">
          No Leave found.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md">
      {/* ==> Header with back button and title */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => window.history.back()}
          className="flex items-center justify-center gap-3 px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-full shadow-sm hover:shadow-md transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>
        <h2 className="md:text-2xl text-md font-bold text-[#11254A]">
          Leave Approval Requests
        </h2>
      </div>

      {/* ==> Table to show leave requests */}
      <LeaveApprovalTable
        userData={userData}
        handleActionClick={handleActionClick}
      />

      {/* ==> Modal for manager comment and action */}
      <LeaveApprovalCommentModel
        selectedLeave={selectedLeave}
        setSelectedLeave={setSelectedLeave}
        setComment={setComment}
        handleSubmit={handleSubmit}
        actionType={actionType}
        comment={comment}
      />
    </div>
  );
};

export default LeaveApprovalTableForManager;
